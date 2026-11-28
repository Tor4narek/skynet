import unittest
from backend.router_search import detect_router, parse_router_results

class RouterSearchTests(unittest.TestCase):
    def test_known_model_only_for_router_context(self):
        self.assertEqual(detect_router('Мой роутер TP-Link Archer C6', False), ('tp-link.com', 'Archer C6'))
        self.assertIsNone(detect_router('Расскажи о TP-Link Archer C6', False))
        self.assertEqual(detect_router('TP-Link Archer C6', True), ('tp-link.com', 'Archer C6'))
        self.assertIsNone(detect_router('роутер TP-Link 89123456789', True))
        self.assertEqual(detect_router('Мой роутер Archer C6', False), ('tp-link.com', 'Archer C6'))
        self.assertIsNone(detect_router('Мой ноутбук ASUS X515', True))
        self.assertEqual(detect_router('роутер Archer C6, телефон 89123456789', False), ('tp-link.com', 'Archer C6'))

    def test_official_matching_router_only(self):
        xml = '''<yandexsearch><response><results><grouping><group>
        <doc><url>https://www.tp-link.com/ru/home-networking/wifi-router/archer-c6/</url><title>Archer C6 Wi-Fi роутер</title><passages><passage>WAN 1000 Мбит/с</passage></passages></doc>
        <doc><url>https://example.com/archer-c6/</url><title>Archer C6 роутер</title></doc>
        <doc><url>https://tp-link.com/other</url><title>Archer C60 роутер</title></doc>
        </group></grouping></results></response></yandexsearch>'''
        result = parse_router_results(xml.encode(), 'tp-link.com', 'Archer C6')
        self.assertEqual(len(result), 1)
        self.assertIn('WAN 1000', result[0]['snippet'])

if __name__ == '__main__': unittest.main()
