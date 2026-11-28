import unittest
from backend.router_search import detect_fuzzy_router, parse_router_candidates

class FuzzyRouterTests(unittest.TestCase):
    def test_remembers_brand_and_converts_spelled_letters(self):
        history=[{'role':'user','content':'У меня роутер асус'}, {'role':'assistant','content':'Назовите модель роутера ASUS'}]
        self.assertEqual(detect_fuzzy_router('эр ти эй икс пятьдесят восемь ю',history), ('asus.com','ASUS','RTAX58U'))
        self.assertEqual(detect_fuzzy_router('утер джи эм ди эйч',history), ('asus.com','ASUS','GMDH'))

    def test_no_search_for_unrelated_content_or_personal_data(self):
        history=[{'role':'user','content':'У меня роутер асус'},{'role':'assistant','content':'Какая модель роутера?'}]
        self.assertIsNone(detect_fuzzy_router('мой телефон 89991234567',history))
        self.assertIsNone(detect_fuzzy_router('сколько стоит подключение',history))
        self.assertIsNone(detect_fuzzy_router('эр ти эй икс',[]))
        self.assertIsNone(detect_fuzzy_router('эр ти эй икс', [history[0], {'role':'assistant','content':'Какая модель телефона?'}]))

    def test_candidates_only_close_models_on_official_router_pages(self):
        xml=b'''<yandexsearch><doc><url>https://www.asus.com/networking-iot-servers/wifi-routers/asus-wifi-routers/rt-ax58u/</url><title>RT-AX58U WiFi Router</title></doc><doc><url>https://example.com/</url><title>RT-AX58U router</title></doc><doc><url>https://www.asus.com/laptops/rt-ax58u/</url><title>RT-AX58U Laptop</title></doc><doc><url>https://www.asus.com/networking/wifi-routers/rt-ax95q/</url><title>RT-AX95Q WiFi Router</title></doc></yandexsearch>'''
        items=parse_router_candidates(xml,'asus.com','ASUS','RTAX58U')
        self.assertEqual([x['model'] for x in items], ['RT-AX58U'])

class SpokenTpLinkTests(unittest.TestCase):
    def test_spoken_tp_link_model_from_single_utterance(self):
        from backend.router_search import detect_fuzzy_router
        self.assertEqual(detect_fuzzy_router('мой роутер тп линк арчер эй икс три тысячи',[]),('tp-link.com','TP-Link','ARCHERAX3000'))

    def test_spoken_tp_link_model_after_router_question(self):
        from backend.router_search import detect_fuzzy_router
        history=[{'role':'user','content':'у меня роутер тп линк'},{'role':'assistant','content':'Назовите модель роутера'}]
        self.assertEqual(detect_fuzzy_router('арчер эй икс три тысячи',history),('tp-link.com','TP-Link','ARCHERAX3000'))

    def test_unrelated_speech_never_searches(self):
        from backend.router_search import resolve_router_request
        history=[{'role':'user','content':'у меня роутер тп линк'},{'role':'assistant','content':'Назовите модель роутера'}]
        self.assertIsNone(resolve_router_request('мой телефон 89123456789',history,False))

    def test_tp_link_candidates_use_model_not_wifi_speed_class(self):
        xml=b'<yandexsearch><doc><url>https://www.tp-link.com/us/home-networking/wifi-router/archer-ax3000/</url><title>Archer AX3000 | Router</title></doc><doc><url>https://www.tp-link.com/us/home-networking/wifi-router/archer-ax55/</url><title>Archer AX55 | AX3000 Wi-Fi Router</title></doc></yandexsearch>'
        result=parse_router_candidates(xml,'tp-link.com','TP-Link','ARCHERAX3000')
        self.assertEqual([x['model'] for x in result],['Archer AX3000'])
