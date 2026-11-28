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

class RouterConversationTests(unittest.TestCase):
    def test_searches_confirmed_model_from_previous_assistant_question(self):
        from backend.router_search import resolve_router_request
        history=[{'role':'assistant','content':'По делу: модель TP-Link Archer AX3000 назовите точно, как на наклейке, — тогда проверю WAN, LAN и Wi-Fi.'}]
        self.assertEqual(resolve_router_request('это точно как на наклейке', history, False), ('tp-link.com','Archer AX3000'))
        self.assertEqual(resolve_router_request('блядина ты тупая это точно как на наклейке', history, False), ('tp-link.com','Archer AX3000'))
        self.assertEqual(resolve_router_request('TP-Link Archer AX3000', history, False), ('tp-link.com','Archer AX3000'))

    def test_does_not_search_without_confirmation_or_router_context(self):
        from backend.router_search import resolve_router_request
        history=[{'role':'assistant','content':'Уточните модель роутера TP-Link Archer AX3000.'}]
        self.assertIsNone(resolve_router_request('нет, это не мой роутер',history,False))
        self.assertIsNone(resolve_router_request('нет, это не точно',history,False))
        self.assertIsNone(resolve_router_request('когда приедет мастер?',history,False))
        self.assertIsNone(resolve_router_request('TP-Link Archer AX3000',[{'role':'assistant','content':'Какую модель телефона вы выбрали?'}],False))

class ExactModelTests(unittest.TestCase):
    def test_does_not_confuse_pro_with_base_model(self):
        xml=b'''<yandexsearch><doc><url>https://www.tp-link.com/us/home-networking/wifi-router/archer-ax3000-pro/</url><title>Archer AX3000 Pro Router</title></doc><doc><url>https://www.tp-link.com/us/home-networking/wifi-router/archer-ax3000/</url><title>Archer AX3000 | Router</title></doc></yandexsearch>'''
        items=parse_router_results(xml,'tp-link.com','Archer AX3000')
        self.assertEqual(len(items),1)
        self.assertTrue(items[0]['url'].endswith('/archer-ax3000/'))

class RouterKeepChoiceTests(unittest.TestCase):
    def test_keeping_named_router_triggers_search(self):
        from backend.router_search import resolve_router_request
        history=[{'role':'assistant','content':'Теперь по роутеру TP-Link Archer AX3000: совместимость неизвестна. Оставляем его или отложим проверку?'}]
        self.assertEqual(resolve_router_request('оставляем его',history,False),('tp-link.com','Archer AX3000'))
        self.assertIsNone(resolve_router_request('отложим проверку',history,False))
        self.assertIsNone(resolve_router_request('нет, не оставляем',history,False))

class SelectedTariffRouterTests(unittest.TestCase):
    def test_searches_previously_named_router_when_tariff_is_selected(self):
        from backend.router_search import resolve_router_request
        history=[{'role':'user','content':'У меня роутер TP-Link Archer AX3000'}, {'role':'assistant','content':'Рекомендую Хочу СкайНэт 400. Ставлю?'}]
        self.assertEqual(resolve_router_request('просто давай этот тариф',history,True),('tp-link.com','Archer AX3000'))
        self.assertIsNone(resolve_router_request('а сколько стоит подключение',history,True))
        self.assertIsNone(resolve_router_request('просто давай этот тариф',history,False))

class VerifiedFactsTests(unittest.TestCase):
    def test_gigabit_ports_are_attributed_to_document_revision(self):
        from backend.router_search import verified_router_facts
        sources=[{'title':'Archer AX3000(US) 2.6_Datasheet','url':'https://static.tp-link.com/model.pdf','snippet':'Ethernet Ports: One Gigabit WAN Port, four Gigabit LAN Ports'}]
        result=verified_router_facts(sources)
        self.assertEqual(result['wan_mbps'],1000)
        self.assertEqual(result['lan_mbps'],1000)
        self.assertEqual(result['lan_count'],4)
        self.assertEqual(result['revision'],'US 2.6')

    def test_wan_and_lan_must_come_from_same_source(self):
        from backend.router_search import verified_router_facts
        sources=[{'title':'rev 1','url':'https://example.com/one','snippet':'One Gigabit WAN Port'}, {'title':'rev 2','url':'https://example.com/two','snippet':'four Gigabit LAN Ports'}]
        self.assertIsNone(verified_router_facts(sources))

    def test_comparison_is_conditional_on_hardware_version(self):
        from backend.router_search import router_facts_message
        facts={'wan_mbps':1000,'lan_mbps':1000,'lan_count':4,'revision':'US 2.6'}
        message=router_facts_message('Archer AX3000',facts,{'speed_mbits':400})
        self.assertIn('US 2.6',message)
        self.assertIn('400',message)
        self.assertIn('если',message.lower())
        self.assertIn('ревизи',message.lower())

class RouterRepeatedRequestTests(unittest.TestCase):
    def test_retry_after_previous_unsuccessful_answer(self):
        from backend.router_search import resolve_router_request
        history=[{'role':'assistant','content':'Принято, оставляем ваш TP-Link Archer AX3000 — совместимость по WAN и LAN подтвердить пока нельзя, уточните при подключении.'}]
        self.assertEqual(resolve_router_request('проверь его',history,False),('tp-link.com','Archer AX3000'))
        self.assertEqual(resolve_router_request('найди в интернете',history,False),('tp-link.com','Archer AX3000'))
        self.assertIsNone(resolve_router_request('не надо ничего искать',history,False))
