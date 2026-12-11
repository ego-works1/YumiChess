const BOTS=[
 {id:'baby',n:'Baby Yumi',e:250,f:'hue-rotate(300deg) saturate(1.3) brightness(1.15)',d:0,bl:1,k:1,d2:'Zieht quasi zufällig. Jagt hauptsächlich Laserpunkte.',L:['„Miau?“','„Ist das ein Springer oder ein Pferd?“','„Pfote ausgerutscht!“']},
 {id:'yumi',n:'Yumi',e:600,f:'hue-rotate(120deg)',d:1,bl:.5,k:6,d2:'Die freundliche Katze. Spielt gemütlich und liebt Snacks.',L:['„Miau! War das ein guter Zug?“','„Ich habe absolut einen Plan. Vielleicht.“','„Pfote sagt: Schach!“']},
 {id:'snack',n:'Snack Yumi',e:900,f:'hue-rotate(40deg) saturate(1.4)',d:1,bl:.25,k:4,d2:'Denkt nur an Leckerlis, rechnet aber erstaunlich gut.',L:['„Dein Läufer sieht lecker aus.“','„Ich nehme den Bauern. Nom.“','„Erst Snack, dann Matt.“']},
 {id:'sleepy',n:'Sleepy Yumi',e:1200,f:'hue-rotate(240deg) brightness(.85)',d:2,bl:.3,k:5,d2:'Halb verschlafen, aber nicht zu unterschätzen.',L:['„*gähn* Du bist dran…“','„Fünf Minuten noch…“','„Zzz… Schach? Oh.“']},
 {id:'ninja',n:'Ninja Yumi',e:1500,f:'grayscale(1) contrast(1.3) brightness(.85)',d:2,bl:.12,k:3,d2:'Lautlos, schnell, taktisch. Du hörst sie nie kommen.',L:['„Du hast mich nicht kommen sehen.“','„Schatten-Gambit.“','„Lautlos. Tödlich. Katze.“']},
 {id:'dark',n:'Dark Yumi',e:1900,sf:{elo:1900,ms:450},f:'contrast(1.15) saturate(1.5)',d:3,bl:.05,k:2,d2:'Rote Augen. Kalte Pfoten. Null Gnade.',L:['„Du hast gerade meine Aura gefüttert.“','„Dein König sieht nervös aus.“','„+999 Aura. Skill issue.“']},
 {id:'evil',n:'Evil Yumi',e:2000,el:'??',f:'hue-rotate(-20deg) saturate(2) contrast(1.3) brightness(.75)',d:2,bl:.1,k:3,joke:1,d2:'<b>Joke-Bot:</b> Jeder Fehler wird von ihren Laseraugen bestraft – die Figur verschwindet für immer. Mit jedem Fehler wird sie wütender.',L:['„Ich beobachte dich…“','„Mach bloß keinen Fehler.“','„Meine Augen sind schon aufgeladen.“']},
 {id:'magnus',n:'Magnus Yumi',e:3600,sf:{ms:1500},f:'sepia(1) saturate(2.6) hue-rotate(-15deg)',d:3,bl:0,k:1,d2:'Die Pfoten-Großmeisterin. Hat 9 Leben und 9000 Elo im Herzen.',L:['„Ich habe das vor drei Zügen berechnet.“','„Eine interessante Ungenauigkeit.“','„Die Katze spielt nicht. Die Katze dominiert.“']}
];
/* Zusatzdaten: Farbe (c), Titel (t), Intro-Zeile fürs VS-Bild (i) */
const X={baby:['#ff7ac8','Das Anfänger-Kätzchen','„Miau?“ – Sie weiß nicht mal, wie der Springer zieht.'],
 yumi:['#4cd964','Die freundliche Katze','„Miau! Wollen wir spielen?“'],
 snack:['#ff9f1a','Die Leckerli-Jägerin','„Erst Snack, dann Schachmatt.“'],
 sleepy:['#5b7cff','Die Verschlafene','„Zzz… fünf Minuten noch…“'],
 ninja:['#9aa0a6','Die Schattenpfote','„Du hörst mich nie kommen.“'],
 dark:['#ff5a36','Die Dunkle Katze (Stockfish-Elo 1900)','„Mein Schatten spielt besser als du.“'],
 evil:['#ff1a1a','Das Laser-Biest · Joke-Bot','„Ich beobachte dich… Mach. Bloß. Keinen. Fehler.“'],
 magnus:['#ffd24a','Die Pfoten-Großmeisterin · Stockfish 19','⚙ STOCKFISH 19 ONLINE · NNUE GELADEN · 9000 ELO IM HERZEN']};
BOTS.forEach(b=>{const x=X[b.id];b.c=x[0];b.t=x[1];b.i=x[2]});
