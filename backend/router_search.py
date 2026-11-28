"""Narrow web lookup for router models on manufacturer sites."""
import re
import xml.etree.ElementTree as ET
from urllib.parse import urlsplit

import grpc
from yandex.cloud.searchapi.v2 import search_query_pb2, search_service_pb2, search_service_pb2_grpc

BRANDS = {
    'tp-link': 'tp-link.com', 'tplink': 'tp-link.com', 'keenetic': 'keenetic.com',
    'asus': 'asus.com', 'd-link': 'dlink.com', 'dlink': 'dlink.com',
    'tenda': 'tendacn.com', 'cudy': 'cudy.com', 'mikrotik': 'mikrotik.com',
    'huawei': 'huawei.com', 'zyxel': 'zyxel.com', 'mercusys': 'mercusys.com',
    'netgear': 'netgear.com', 'xiaomi': 'mi.com',
}
BRAND_RE = re.compile(r'(?<![\w-])(' + '|'.join(map(re.escape, BRANDS)) + r')(?![\w-])\s+([A-Za-z][A-Za-z0-9-]{0,25}(?:\s+[A-Za-z]{0,5}\d[A-Za-z0-9-]{0,15})?)', re.I)
ROUTER_WORDS = re.compile(r'роутер|маршрутизатор|router', re.I)


def detect_router(text, router_context=False):
    if not isinstance(text, str) or not (router_context or ROUTER_WORDS.search(text)):
        return None
    if re.search(r'ноутбук|смартфон|телефон|принтер|laptop|printer', text, re.I) and not ROUTER_WORDS.search(text):
        return None
    match = BRAND_RE.search(text)
    if not match:
        known = re.search(r'(?<![\w-])(Archer|Deco)\s+([A-Za-z]{0,5}\d[A-Za-z0-9-]{0,15})(?![\w-])', text, re.I)
        return ('tp-link.com', known.group(1) + ' ' + known.group(2)) if known else None
    model = match.group(2).strip()
    if not re.search(r'\d', model) or re.search(r'\d{7,}', model):
        return None
    return BRANDS[match.group(1).lower()], model


def parse_router_results(raw, domain, model):
    root = ET.fromstring(raw)
    model_parts = re.findall(r'[A-Za-z]+|\d+', model.lower())
    pattern = re.compile(r'(?<![a-z0-9])' + r'[\s-]*'.join(map(re.escape, model_parts)) + r'(?![a-z0-9])', re.I)
    results = []
    for doc in root.findall('.//doc'):
        url = doc.findtext('url', '')
        parts = urlsplit(url)
        if parts.scheme != 'https' or (parts.hostname != domain and not (parts.hostname or '').endswith('.' + domain)):
            continue
        title = ' '.join(''.join(doc.find('title').itertext()).split()) if doc.find('title') is not None else ''
        passages = ' '.join(' '.join(''.join(p.itertext()).split()) for p in doc.findall('.//passage'))
        if not pattern.search(title) or not ROUTER_WORDS.search(title + ' ' + passages + ' ' + parts.path):
            continue
        results.append({'url': url, 'title': title[:300], 'snippet': passages[:1800]})
        if len(results) == 3:
            break
    return results


async def search_router(domain, model, api_key, folder):
    if domain not in BRANDS.values() or not re.fullmatch(r'[A-Za-z0-9 -]{2,45}', model):
        raise ValueError('Invalid router model')
    request = search_service_pb2.WebSearchRequest(
        query=search_query_pb2.SearchQuery(search_type=search_query_pb2.SearchQuery.SEARCH_TYPE_RU,
            query_text=f'site:{domain} "{model}" роутер router WAN LAN характеристики',
            family_mode=search_query_pb2.SearchQuery.FAMILY_MODE_MODERATE),
        folder_id=folder, response_format=search_service_pb2.WebSearchRequest.FORMAT_XML,
        max_passages=4, group_spec=search_service_pb2.GroupSpec(
            group_mode=search_service_pb2.GroupSpec.GROUP_MODE_FLAT, groups_on_page=5, docs_in_group=1))
    async with grpc.aio.secure_channel('searchapi.api.cloud.yandex.net:443', grpc.ssl_channel_credentials()) as channel:
        response = await search_service_pb2_grpc.WebSearchServiceStub(channel).Search(
            request, metadata=(('authorization', 'Api-Key ' + api_key),), timeout=15)
    if len(response.raw_data) > 1_000_000:
        raise ValueError('Search response too large')
    return parse_router_results(response.raw_data, domain, model)
