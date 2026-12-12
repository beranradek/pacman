# PACMAN.HLP

_Extracted from PACMAN.HLP (WinHelp 3.1, cp1250) - text only, best effort._

## Pravidla hry

Pravidla

Na začátku hry má každý pacman šest životů. Cílem je posbírat všechny kuličky v levelu. Váš úkol vám budou často ztěžovat nepřátelé, každý střet s nepřítelem Vás stojí jeden život a vrátí Vás zpět na startovní pozici. Po ukončení hry budete moci začít hru znovu od posledního objeveného levelu. Na konci vyhrává hráč s největším počtem bodů, nejlepších deset výsledků je zapisováno do highscore.

Zpřístupňování levelů

Po instalaci je zpřístupněný pouze první level, další level se zpřístupní vždy po ukončení nejvyššího objeveného kola.

Ve hře se objevují následující bonusy, které Vám mnohdy ulehčí život:

![bm0](images/bm0.png) 	"Požírání" nepřátel. Získáte body navíc a polapený nepřítel se objeví na své startovní pozici.

![bm1](images/bm1.png) 	Zpomalení nepřátel.

![bm2](images/bm2.png) 	Neviditelnost. Nepřátelé o vás ztratí zájem. Po dobu, kdy jste neviditelní, Vám nemohou ublížit.

![bm3](images/bm3.png) 	Pokud nemáte maximum (6) životů, získáte život navíc.

![bm4](images/bm4.png) 	Body navíc.

## Ovládání programu

Pohyb jednotlivých hráčů

(nahoru, dolu, doleva, doprava)

Player 1:	w, s, a, d

Player 2: 	kurzorové klávesy

Player 3: 	i, k, j, l

Player 4:	5, 2, 1, 3

Tyto klávesy lze předefinovat v nastavení hry. Zde lze také určit počet hráčů, vypnout či zapnout zvuky.

Klávesové zkratky

p, Pause	Pauza

F1		Nápověda

F2		Nová hra

F3		Načtení mapy

F5		Spuštění posledního hraného levelu

F6		Spuštění posledního objeveného levelu

Alt+H	Zobrazení highscore

Alt+S	Nastavení programu

Alt+O	Informace o programu

Alt+K	Ukončení programu

## Popis menu

Položky hlavního menu

Hra:

Nová hra... 	[F2]	Spustí dialog pro novou hru s výběrem levelu a zadáním jmen hráčů.

Načíst mapu... 	[F3]	Umožní zadat jméno souboru s vlastním levelem. Více viz. Tvorba vlastní mapy .

Minulý level 	[F5]	Spustí novou hru od posledního hraného levelu s aktuálními jmény hráčů.

Nejvyšší level 	[F6]	Spustí novou hru od posledního objeveného levelu s aktuálními jmény hráčů.

Highscore... 	[Alt+H]	Zobrazí deset nejlepších dosažených výsledků ve hře.

Konec		[Alt+K]	Okamžité ukončení programu.

Nastavení:

Nastavení...	[Alt+S]	Zobrazí dialog s nastavením hry: Nastavení počtu hráčů, vypnutí/zapnutí zvuků. V dialogu

je možné předefinovat ovládání pro jednotlivé hráče. To se provádí kliknutím na příslušné

políčko a následným stisknutím kláves pro pohyb nahoru, dolu, doleva a doprava.

Nápověda:

Nápověda	[F1]	Zobrazí tuto nápovědu ke hře.

O programu	[Alt+O]	Stručné informace o programu.

## Tvorba vlastní mapy

Vytvoření vlastního levelu

Na internetové adrese http://www.beranr.webzdarma.cz/download/peditor.zip je k dispozici Editor levelů, popř. můžete vytvořit level ručně:

V adresáři "level" je umístěna vzorová mapa "Hurikán.lvl". Soubor otevřete v libovolném textovém editoru, jeho modifikací snadno vytvoříte vlastní level ke hře. Jestě však pár nutných poznámek:

- rozměry herního pole mohou být nejvýše 15 x 30 (výška x šířka)

- musí být zadány souřadnice pro všechny 4 možné hráče

- počet nepřátel může být libovolný (i 0), musí se však shodovat s počtem následně zadaných souřadnic!

- popořadě typy jednotlivých zdí ve hře (1-6):

![bm5](images/bm5.png) ![bm6](images/bm6.png) ![bm7](images/bm7.png) ![bm8](images/bm8.png) ![bm9](images/bm9.png) ![bm10](images/bm10.png)

- bonusy se na herní plochu umísťují automaticky na náhodnou volnou pozici. Zadává se pouze (ne)objevování bonusu (0/1)

- mapa musí být umístěna v adresáři "level" v souboru s příponou ".lvl"

- soubor levelu lze načíst pomocí položky "Načíst mapu..." v hlavním menu. Standardní levely hry tímto způsobem spouštět nelze.

- po dohrání mapy hra automaticky pokračuje prvním levelem hry...

Do hry lze obdobně přidat i standardní level. Jako signatura levelu se ovšem uvádí číslo levelu. V souboru "pconfig.ini" následně upravte první řádek tak, aby obsahoval celkový počet levelů ve hře, a do souboru "plevel.ini" připište na konec další řádek s názvem souboru levelu (ten musí být umístěn taktéž v adresáři "level"). První řádek "plevel.ini" obsahuje počet zpřístupněných levelů.

## O programu

Pacman

Verze:	1.0

Autor:	Radek Beran

berad@quick.cz

http://www.beranr.webzdarma.cz

Copyright © 2003

Program lze volně šířit jako FREEWARE, nikoliv za účelem zisku.

Hra je vytvořena v Delphi 7.0, jakékoliv dotazy a připomínky nebo upozornění

na chyby posílejte prosím na výše uvedenou e-mailovou adresu.
