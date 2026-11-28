import json
import unittest
from unittest.mock import AsyncMock, patch
from fastapi.testclient import TestClient
from backend.app import app

class FakeResponse:
    async def __aenter__(self): return self
    async def __aexit__(self, *args): return False
    def raise_for_status(self): pass
    async def aiter_lines(self):
        yield 'data: ' + json.dumps({'choices':[{'delta':{'content':'Это ваш роутер?'}}]})
        yield 'data: [DONE]'

class FakeClient:
    def __init__(self, **kwargs): pass
    async def __aenter__(self): return self
    async def __aexit__(self, *args): return False
    def stream(self, *args, **kwargs): return FakeResponse()

class RouterFlowTests(unittest.TestCase):
    def test_candidate_panel_is_emitted_before_any_exact_lookup(self):
        candidate={'brand':'ASUS','model':'RT-AX58U','url':'https://www.asus.com/networking/wifi-routers/rt-ax58u/'}
        with patch('backend.app.search_router_candidates', new=AsyncMock(return_value=[candidate])) as fuzzy, patch('backend.app.search_router', new=AsyncMock()) as exact, patch('backend.app.httpx.AsyncClient', FakeClient), patch('backend.app.key', return_value='fake'):
            with TestClient(app).websocket_connect('/ws',headers={'origin':'https://skynet.ru'}) as ws:
                ws.receive_json()
                ws.send_json({'type':'text.message','request_id':'1','text':'эр ти эй икс пятьдесят восемь ю', 'history':[{'role':'user','content':'роутер асус'},{'role':'assistant','content':'Назовите модель роутера ASUS'}], 'workflow':{},'voice':False})
                events=[]
                while True:
                    event=ws.receive_json();events.append(event)
                    if event.get('type')=='state.changed' and event.get('state')=='idle':break
        panels=[e for e in events if e.get('action')=='router_candidates']
        self.assertEqual(panels[0]['candidates'][0]['model'],'RT-AX58U')
        fuzzy.assert_awaited_once();exact.assert_not_awaited()

    def test_confirming_model_runs_exact_search_without_selected_tariff(self):
        sources=[{'url':'https://www.tp-link.com/us/home-networking/wifi-router/archer-ax3000/','title':'Archer AX3000 Wi-Fi Router','snippet':'One Gigabit WAN port.'}]
        with patch('backend.app.search_router',new=AsyncMock(return_value=sources)) as exact, patch('backend.app.httpx.AsyncClient',FakeClient),patch('backend.app.key',return_value='fake'):
            with TestClient(app).websocket_connect('/ws',headers={'origin':'https://skynet.ru'}) as ws:
                ws.receive_json()
                ws.send_json({'type':'text.message','request_id':'2','text':'это точно как на наклейке','history':[{'role':'assistant','content':'Модель TP-Link Archer AX3000 назовите точно, как на наклейке — тогда проверю WAN и LAN.'}],'workflow':{},'voice':False})
                events=[]
                while True:
                    event=ws.receive_json();events.append(event)
                    if event.get('type')=='state.changed' and event.get('state') in ('idle','error'):break
        self.assertTrue(any(e.get('type')=='router.searching' for e in events))
        self.assertTrue(any(e.get('action')=='router_sources' for e in events))
        self.assertEqual(exact.await_args.args[:2],('tp-link.com','Archer AX3000'))

    def test_missing_sources_does_not_guess_specs(self):
        with patch('backend.app.search_router',new=AsyncMock(return_value=[])),patch('backend.app.httpx.AsyncClient',FakeClient),patch('backend.app.key',return_value='fake'):
            with TestClient(app).websocket_connect('/ws',headers={'origin':'https://skynet.ru'}) as ws:
                ws.receive_json()
                ws.send_json({'type':'text.message','request_id':'3','text':'Мой роутер TP-Link Archer AX3000','history':[],'workflow':{},'voice':False})
                events=[]
                while True:
                    event=ws.receive_json();events.append(event)
                    if event.get('type')=='state.changed' and event.get('state') in ('idle','error'):break
        text=next(e['text'] for e in events if e['type']=='assistant.text.final')
        self.assertIn('Не удалось найти подтверждённые характеристики',text)
        self.assertNotIn('современный',text)

    def test_connect_timeout_is_reported_as_upstream_connection_error(self):
        import httpx
        class TimeoutClient(FakeClient):
            async def __aenter__(self):
                raise httpx.ConnectTimeout('timed out')
        with patch('backend.app.httpx.AsyncClient',TimeoutClient),patch('backend.app.key',return_value='fake'):
            with TestClient(app).websocket_connect('/ws',headers={'origin':'https://skynet.ru'}) as ws:
                ws.receive_json();ws.send_json({'type':'text.message','request_id':'4','text':'Здравствуйте','history':[],'workflow':{},'voice':False})
                events=[]
                while True:
                    event=ws.receive_json();events.append(event)
                    if event.get('type')=='state.changed' and event.get('state')=='error':break
        self.assertIn('Yandex AI Studio',next(e['message'] for e in events if e['type']=='error'))

    def test_verified_ports_are_reported_even_if_earlier_answer_said_unknown(self):
        source={'title':'Archer AX3000(US) 2.6_Datasheet','url':'https://static.tp-link.com/test.pdf','snippet':'Ethernet Ports: One Gigabit WAN Port, four Gigabit LAN Ports'}
        with patch('backend.app.search_router',new=AsyncMock(return_value=[source])),patch('backend.app.httpx.AsyncClient',FakeClient),patch('backend.app.key',return_value='fake'):
            with TestClient(app).websocket_connect('/ws',headers={'origin':'https://skynet.ru'}) as ws:
                ws.receive_json();ws.send_json({'type':'text.message','request_id':'5','text':'оставляем его','history':[{'role':'assistant','content':'Роутер TP-Link Archer AX3000: совместимость неизвестна. Оставляем его или отложим проверку?'}], 'tariffs':[{'id':400,'speed_mbits':400}], 'workflow':{'selected_tariff_id':'400'},'voice':False})
                events=[]
                while True:
                    event=ws.receive_json();events.append(event)
                    if event.get('type')=='state.changed' and event.get('state') in ('idle','error'):break
        text=next(e['text'] for e in events if e['type']=='assistant.text.final')
        self.assertIn('US 2.6',text);self.assertIn('400',text);self.assertIn('WAN',text)
        self.assertTrue(any(e.get('action')=='router_sources' for e in events))
