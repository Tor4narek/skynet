import unittest
from backend.app import ActionFilter

class ActionTests(unittest.TestCase):
    def test_tariff_id_split_across_chunks_is_hidden_and_captured(self):
        f = ActionFilter()
        visible = ''.join(f.feed(c) for c in 'Рекомендую. [[TARIFF_ID:42]]') + f.feed('', final=True)
        self.assertEqual(visible, 'Рекомендую. ')
        self.assertEqual(f.tariff_id, '42')

    def test_unfinished_marker_is_not_shown(self):
        f = ActionFilter()
        self.assertEqual(f.feed('Текст [[TARIFF_ID:42', final=True), 'Текст ')

if __name__ == '__main__':
    unittest.main()
