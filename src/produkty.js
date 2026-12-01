import blender from './assets/produkty/blender-kuchenny.webp'
import szlifierka from './assets/produkty/szlifierka-dewalt.webp'
import odkurzacz from './assets/produkty/odkurzacz-dyson.webp'
import glosnik from './assets/produkty/glosnik-jbl.webp'
import cerave from './assets/produkty/zestaw-cerave.webp'
import miski from './assets/produkty/zestaw-misek.webp'
import krem from './assets/produkty/krem-uv.webp'
import lego from './assets/produkty/klocki-lego.webp'

export const produkty = [
  {
    id: 1,
    nazwa: 'Blender kielichowy',
    kategoria: 'Kuchnia',
    opis: 'Przygotuj koktajle, smoothie i inne domowe napoje. Praktyczny blender sprawdzi się w codziennym gotowaniu.',
    cena: 249,
    zdjecie: blender,
  },
  {
    id: 2,
    nazwa: 'Szlifierka kątowa DeWalt',
    kategoria: 'Narzędzia',
    opis: 'Poręczne elektronarzędzie do prac warsztatowych i remontowych. Przydatne podczas cięcia oraz szlifowania.',
    cena: 429,
    zdjecie: szlifierka,
  },
  {
    id: 3,
    nazwa: 'Odkurzacz bezprzewodowy Dyson',
    kategoria: 'Dom',
    opis: 'Bezprzewodowy odkurzacz ułatwiający sprzątanie w domu. Swoboda ruchu pozwala wygodnie dotrzeć do różnych pomieszczeń.',
    cena: 1899,
    zdjecie: odkurzacz,
  },
  {
    id: 4,
    nazwa: 'Głośnik Bluetooth JBL',
    kategoria: 'Elektronika',
    opis: 'Słuchaj ulubionej muzyki bezprzewodowo dzięki połączeniu Bluetooth. Kompaktowy głośnik sprawdzi się w domu i poza nim.',
    cena: 349,
    zdjecie: glosnik,
  },
  {
    id: 5,
    nazwa: 'Zestaw pielęgnacyjny CeraVe',
    kategoria: 'Uroda',
    opis: 'Zestaw kosmetyków do codziennej pielęgnacji skóry. Dobry wybór dla osób, które chcą mieć ulubione produkty pod ręką.',
    cena: 89.99,
    zdjecie: cerave,
  },
  {
    id: 6,
    nazwa: 'Zestaw misek kuchennych',
    kategoria: 'Kuchnia',
    opis: 'Praktyczny zestaw misek do przygotowywania i serwowania potraw. Przyda się podczas codziennego gotowania.',
    cena: 59.99,
    zdjecie: miski,
  },
  {
    id: 7,
    nazwa: 'Krem z filtrem UV',
    kategoria: 'Uroda',
    opis: 'Krem do codziennej pielęgnacji i ochrony skóry przed promieniowaniem UV. Wygodny element kosmetyczki na słoneczne dni.',
    cena: 45,
    zdjecie: krem,
  },
  {
    id: 8,
    nazwa: 'Klocki LEGO',
    kategoria: 'Zabawki',
    opis: 'Zestaw klocków do kreatywnej zabawy i budowania własnych konstrukcji. Pomysł na prezent dla miłośników LEGO.',
    cena: 219,
    zdjecie: lego,
  },
]
