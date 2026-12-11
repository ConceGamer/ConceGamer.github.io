document.addEventListener('DOMContentLoaded', function() {
    // Datos del catálogo (simulados)
    const categorias = [
        {
            nombre: "Plataformas de Streaming",
            productos: [
                { id: 1, nombre: "Netflix 1 Mes", precio: 4200, imagen: "images/Netflix.jpg" },
                { id: 2, nombre: "Netflix 2 Meses", precio: 6200, imagen: "images/Netflix.jpg" },
                { id: 5, nombre: "Youtube Premium 1 Mes", precio: 1800, imagen: "images/youtube premium.png" },
                { id: 6, nombre: "Prime Video 1 Mes", precio: 1800, imagen: "images/prime video.png" },
                { id: 7, nombre: "Prime Video 2 Meses", precio: 2800, imagen: "images/prime video.png" },
                { id: 8, nombre: "Crunchyroll 1 Mes", precio: 1800, imagen: "images/crunchyroll.png" },
                { id: 9, nombre: "Crunchyroll 2 Meses", precio: 2800, imagen: "images/crunchyroll.png" },
                { id: 10, nombre: "Vix 1 Mes", precio: 1800, imagen: "images/VixPremium.jpg" },
                { id: 51, nombre: "Vix 2 Meses", precio: 2800, imagen: "images/VixPremium.jpg" },
                { id: 52, nombre: "Paramount 1 Mes", precio: 1800, imagen: "images/paramount plus.png" },
                { id: 53, nombre: "Paramount 2 Meses", precio: 2800, imagen: "images/paramount plus.png" },
                { id: 54, nombre: "IPTV 1 Mes", precio: 1800, imagen: "images/iptv.png" },
                { id: 55, nombre: "IPTV 2 Meses", precio: 2800, imagen: "images/iptv.png" },
                { id: 56, nombre: "Disney Premium 1 Mes", precio: 3500, imagen: "images/disney.jpeg" },
                { id: 57, nombre: "Disney Premium 2 Meses", precio: 5000, imagen: "images/disney.jpeg" },
                { id: 58, nombre: "Disney Premium 3 Meses", precio: 7500, imagen: "images/disney.jpeg" },
                { id: 59, nombre: "Canva 1 Mes", precio: 2000, imagen: "images/canva.png" },
                { id: 60, nombre: "Canva 2 Meses", precio: 3600, imagen: "images/canva.png" },
                { id: 61, nombre: "Spotify 1 Mes", precio: 2000, imagen: "images/Spotify.png" },
                { id: 62, nombre: "Spotify 2 Meses", precio: 3600, imagen: "images/Spotify.png" },
                { id: 63, nombre: "Zapping 1 Mes (+TNT Sports)", precio: 6800, imagen: "images/zapping.png" },
                { id: 64, nombre: "Zapping 2 Meses (+TNT Sports)", precio: 8900, imagen: "images/zapping.png" },
                { id: 307, nombre: "Zapping 3 Meses (+TNT Sports)", precio: 11600, imagen: "images/zapping.png" },
                { id: 65, nombre: "Movistar TV 1 Mes (+TNT Sports)", precio: 6800, imagen: "images/movistar.png" },
                { id: 66, nombre: "Movistar TV 2 Meses (+TNT Sports)", precio: 8900, imagen: "images/movistar.png" },
                { id: 308, nombre: "Movistar TV 3 Meses (+TNT Sports)", precio: 11600, imagen: "images/movistar.png" },
                { id: 3, nombre: "HBO Max 1 Mes", precio: 1800, imagen: "images/HBO MAX.jpg" },
                { id: 4, nombre: "HBO Max 2 Meses", precio: 2800, imagen: "images/HBO MAX.jpg" },
                { id: 84, nombre: "HBO Max 1 Mes (+TNT Sports)", precio: 6800, imagen: "images/HBO MAX.jpg" },
                { id: 85, nombre: "HBO Max 2 Meses (+TNT Sports)", precio: 8900, imagen: "images/HBO MAX.jpg" },
                { id: 309, nombre: "HBO Max 3 Meses (+TNT Sports)", precio: 11600, imagen: "images/HBO MAX.jpg" },
                { id: 91, nombre: "Chat GPT Plus 1 Mes", precio: 8000, imagen: "images/0gpt.jpeg" },
                { id: 92, nombre: "Gemini IA 15 Meses", precio: 12000, imagen: "images/0gemini.jpg" },
                { id: 255, nombre: "Viki Rakuten 1 Mes", precio: 3000, imagen: "images4/viki.png" },
                { id: 256, nombre: "Viki Rakuten 2 Meses", precio: 5000, imagen: "images4/viki.png" },
                { id: 257, nombre: "Mega GO 1 Mes", precio: 1800, imagen: "images5/megago.png" },
                { id: 258, nombre: "Mega Go 2 Meses", precio: 2800, imagen: "images5/megago.png" }
            ]
        },
        {
            nombre: "Juegos PS5",
            productos: [
                { id: 11, nombre: "FC24", precio: 7000, imagen: "images/ps5 fc24.jpg" },
                { id: 12, nombre: "Ratchet & Clank Rift Apart", precio: 6900, imagen: "images/ratchet & clank.jpg" },
                { id: 86, nombre: "Returnal", precio: 6900, imagen: "images/returnal.jpg" },
                { id: 87, nombre: "Resident Evil Village", precio: 8000, imagen: "images/0RE village.jpg" },
                { id: 88, nombre: "Resident Evil Biohazard", precio: 8500, imagen: "images/0RE biohazard.jpg" },
                { id: 89, nombre: "The Devil In Me", precio: 10000, imagen: "images/0thedevilme.png" },
                { id: 90, nombre: "Hunting Simulator 2", precio: 7000, imagen: "images/0hunting simulator.jpg" },
                { id: 110, nombre: "Super pack Resident Evil", precio: 11000, imagen: "images/00superpackresident.jpeg" },
                { id: 111, nombre: "Silent hill 2 + Dragon ball Xenoverse 2", precio: 12000, imagen: "images/00superpacksh2ydbx2.jpeg" },
                { id: 112, nombre: "Triple pack imperdible", precio: 9500, imagen: "images/00triplepackimperdible.jpeg" },
                { id: 119, nombre: "Red Dead Redemption 2", precio: 8000, imagen: "images/reddead2ps5.png"},
                { id: 120, nombre: "Amnesia The Bunker", precio: 7900, imagen: "images/amnesiabunkerps5.png" },
                { id: 121, nombre: "The Callisto Protocol", precio: 9500, imagen: "images/thecallistops5.jpg" },
                { id: 122, nombre: "Far Cry 6", precio: 9500, imagen: "images/farcryps5.jpg"},
                { id: 125, nombre: "God of War Ragnarok", precio: 8000, imagen: "images/gowragnarokps5.jpg" },
                { id: 126, nombre: "Tomb Raider Definitive Survivor Trilogy", precio: 9500, imagen: "images/tombraiderps5.png"},
                { id: 124, nombre: "Call of Duty Modern Warfare 2 ", precio: 8500, imagen: "images/4.jpeg"},
                { id: 131, nombre: "Darksiders Warmastered Edition", precio: 7500, imagen: "images/6.jpeg"},
                { id: 132, nombre: "Darksiders 2 Deathinitive Edition", precio: 7500, imagen: "images/5.jpeg"},
                { id: 133, nombre: "Darksiders 3 Deluxe Edition", precio: 7500, imagen: "images/8.jpeg"},
                { id: 134, nombre: "Outlast", precio: 8500, imagen: "images/7.jpeg"},
                { id: 149, nombre: "Monopoly Family", precio: 8000, imagen: "images/monopolyps5.jpg"},
                { id: 150, nombre: "The Escapists 2", precio: 8000, imagen: "images/escapist2ps5.jpg"},
                { id: 151, nombre: "Crash Bandicoot N Sane Trilogy", precio: 10000, imagen: "images/crashps5.png"},
                { id: 152, nombre: "Wolfestain The New Order", precio: 7500, imagen: "images/wolfps5.jpg"},
                { id: 153, nombre: "Wolfestain Old Blood", precio: 7500, imagen: "images/wolf2ps5.jpg"},
                { id: 154, nombre: "God Of War Deluxe Edition", precio: 6900, imagen: "images/gowps5.jpg"},
                { id: 172, nombre: "Uncharted 4", precio: 7900, imagen: "images/aau4ps5.jpg" },
                { id: 173, nombre: "Call of Duty Modern Warfare Remastered", precio: 17000, imagen: "images/aacodmwps5.jpeg" },
                { id: 174, nombre: "Spyro Trilogy", precio: 10000, imagen: "images/aastps5.jpg" },
                { id: 175, nombre: "Spiderman Miles Morales", precio: 9000, imagen: "images/aasmmps5.webp" },
                { id: 176, nombre: "Call of Duty Modern Warfare 2 Cross-Gen Bundle", precio: 10000, imagen: "images/aacodmiwps5.jpeg" },
                { id: 224, nombre: "It takes two", precio: 10000, imagen: "images2/b.jfif" },
                { id: 225, nombre: "Hogwarts Legacy", precio: 5500, imagen: "images2/c.jpg" },
                { id: 226, nombre: "Need for Speed", precio: 5500, imagen: "images2/f.jfif" },
                { id: 227, nombre: "Unravel", precio: 3500, imagen: "images2/g.jfif" },
                { id: 228, nombre: "Dragonball Xenoverse", precio: 10000, imagen: "images2/j.jfif" },
                { id: 253, nombre: "Pes 2020 + Actualización", precio: 8990, imagen: "images4/cc.jpeg" },
                { id: 254, nombre: "Pes 2021 + Actualización", precio: 10990, imagen: "images4/bb.jpeg" },
                { id: 294, nombre: "Pack CTR Nitro Fueled + Crash N´ sane Trilogy", precio: 10000, imagen: "images6/a (2).jfif" },
                { id: 295, nombre: "Police Simulator Patrol Office", precio: 10000, imagen: "images6/a (7).jfif" },
                { id: 296, nombre: "Call of Duty Infinite Warfare", precio: 10000, imagen: "images6/a (9).jfif" },
                { id: 297, nombre: "Call of Duty Advanced Warfare", precio: 10000, imagen: "images6/a (5).jfif" },
                { id: 298, nombre: "Sekiro", precio: 9000, imagen: "images6/a (3).jpg" },
                { id: 299, nombre: "FC 26", precio: 8500, imagen: "images6/a (1).webp" },
                { id: 300, nombre: "Pre Orden GTA VI", precio: 59000, imagen: "images6/a (3).webp" },
                { id: 301, nombre: "Pre Orden FC 27", precio: 62000, imagen: "images6/a (7).webp" },
                { id: 302, nombre: "Alan Wake 2", precio: 8500, imagen: "images6/a (4).jfif" },
                { id: 303, nombre: "Spiderman", precio: 9000, imagen: "images6/a (2).webp" },
                { id: 304, nombre: "Mafia Trilogy", precio: 8500, imagen: "images6/a (1).jpg" },
                { id: 305, nombre: "God of War 3", precio: 8500, imagen: "images6/a (3).jfif" },
                { id: 306, nombre: "Diablo Eternal Collection", precio: 9000, imagen: "images6/a (5).webp" }
            ]
        },
        {
            nombre: "Juegos PS4",
            productos: [
                { id: 21, nombre: "Alan Wake Remastered", precio: 9990, imagen: "images/alan wake.jpg" },
                { id: 22, nombre: "The Quarry", precio: 9990, imagen: "images/the quarry.jpg" },
                { id: 23, nombre: "The Evil Whitin Digital Bundle", precio: 9990, imagen: "images/the evil within.jpg" },
                { id: 24, nombre: "Assassins Creed Valhalla", precio: 9990, imagen: "images/assassins creed valhalla.jpg" },
                { id: 25, nombre: "Ghost of Tsushima", precio: 9990, imagen: "images/ghost of tsushima.jpg" },
                { id: 26, nombre: "Hot Wheels Unleashed 2 Turbocharged", precio: 9990, imagen: "images/hot wheels.jpg" },
                { id: 27, nombre: "Sherlock Holmes Essential Bundle", precio: 9990, imagen: "images/sherlock holmes.png" },
                { id: 96, nombre: "Resident Evil Village", precio: 8000, imagen: "images/0RE village2.jpg" },
                { id: 97, nombre: "Resident Evil Biohazard", precio: 8500, imagen: "images/0RE biohazard2.jpg" },
                { id: 98, nombre: "Alien Insolation", precio: 8000, imagen: "images/0alien insolation.jpg" },
                { id: 99, nombre: "Life is Strange 2 Complete Edition", precio: 8000, imagen: "images/0lifeisstrange.jpg" },
                { id: 100, nombre: "Resident Evil Code Veronica", precio: 5500, imagen: "images/0RE code veronica.png" },
                { id: 101, nombre: "Lego Marvel Super Heroes", precio: 5000, imagen: "images/0lego marvel.jpg" },
                { id: 102, nombre: "Call of Duty Ghosts", precio: 11000, imagen: "images/0callofduty.jpg" },
                { id: 103, nombre: "Mortal Kombat 11", precio: 6500, imagen: "images/0mortal kombat.png" },
                { id: 104, nombre: "Captain Tsubasa", precio: 9990, imagen: "images/0camptain tsubasa.jpg" },
                { id: 105, nombre: "Greyhill Incident", precio: 9200, imagen: "images/00greyhill.jpeg" },
                { id: 108, nombre: "Green Hell", precio: 8500, imagen: "images/00greenhell.jpeg" },
                { id: 106, nombre: "Triple pack Resident Evil", precio: 9500, imagen: "images/00triplepackresident.jpeg"},
                { id: 107, nombre: "Triple pack Shooters", precio: 9500, imagen: "images/00triplepackshooter.jpeg" },
                { id: 109, nombre: "Super pack Terror", precio: 17000, imagen: "images/00superpackterror.jpeg" },
                { id: 114, nombre: "Super pack Resident Evil", precio: 11000, imagen: "images/00ps4superpackresident.jpeg"},
                { id: 115, nombre: "Red Dead Redemption 2", precio: 8000, imagen: "images/reddead2ps4.png"},
                { id: 116, nombre: "Amnesia The Bunker", precio: 7900, imagen: "images/amnesiabunkerps4.png" },
                { id: 117, nombre: "The Callisto Protocol", precio: 9500, imagen: "images/thecallistops4.png" },
                { id: 118, nombre: "Far Cry 6", precio: 9500, imagen: "images/farcryps4.jpg"},
                { id: 123, nombre: "God of War Ragnarok", precio: 8000, imagen: "images/gowragnarokps4.jpg" },
                { id: 124, nombre: "Tomb Raider Definitive Survivor Trilogy", precio: 9500, imagen: "images/tombraiderps4.jpg"},
                { id: 127, nombre: "Call of Duty Modern Warfare 2 remastered", precio: 8500, imagen: "images/0.jpeg"},
                { id: 128, nombre: "Darksiders Warmastered Edition", precio: 7500, imagen: "images/1.jpeg"},
                { id: 129, nombre: "Darksiders 2 Deathinitive Edition", precio: 7500, imagen: "images/2.jpeg"},
                { id: 130, nombre: "Darksiders 3 Deluxe Edition", precio: 7500, imagen: "images/3.jpeg"},
                { id: 136, nombre: "Remothered", precio: 7000, imagen: "images/9.jpeg"},
                { id: 137, nombre: "Outlast 2", precio: 6900, imagen: "images/13.jpeg"},
                { id: 138, nombre: "Naruto Ultimate Ninja Storm", precio: 7500, imagen: "images/10.jpeg"},
                { id: 139, nombre: "Naruto Ultimate Ninja Storm 2", precio: 7500, imagen: "images/11.jpeg"},
                { id: 140, nombre: "Naruto Ultimate Ninja Storm 3 Fullburst", precio: 7500, imagen: "images/12.jpeg"},
                { id: 141, nombre: "Monopoly Family", precio: 8000, imagen: "images/monopolyps4.jpg"},
                { id: 142, nombre: "The Escapists 2", precio: 8000, imagen: "images/escapist2ps4.jpeg"},
                { id: 143, nombre: "Crash Bandicoot N Sane Trilogy", precio: 10000, imagen: "images/crashps4.jpg"},
                { id: 144, nombre: "Wolfestain The New Order", precio: 7500, imagen: "images/wolfps4.jpg"},
                { id: 145, nombre: "Wolfestain Old Blood", precio: 7500, imagen: "images/wolf2ps4.jpg"},
                { id: 146, nombre: "God Of War Deluxe Edition", precio: 6900, imagen: "images/gowps4.jpg"},
                { id: 147, nombre: "A Way Out", precio: 6500, imagen: "images/awayoutps4.jpg"},
                { id: 148, nombre: "Watchdogs 2", precio: 7000, imagen: "images/watchdogs2ps4.jpg"},
                { id: 171, nombre: "Nickelodeon Kart 2", precio: 6500, imagen: "images/aank2ps4.jpg" },
                { id: 163, nombre: "Uncharted 4", precio: 7900, imagen: "images/aau4ps4.jpg" },
                { id: 164, nombre: "Call of Duty Modern Warfare Remastered ", precio: 7000, imagen: "images/aacodmwps4.jpeg" },
                { id: 165, nombre: "Spyro Trilogy", precio: 10000, imagen: "images/aastps4.jpg" },
                { id: 166, nombre: "Bioshock 2 Remastered", precio: 6000, imagen: "images/aabrps4.jpeg" },
                { id: 167, nombre: "Spiderman Miles Morales", precio: 9000, imagen: "images/aasmmps4.jpg" },
                { id: 168, nombre: "Call of Duty Modern Warfare 2 Cross-Gen Bundle", precio: 10000, imagen: "images/aacodmiwps4.jpeg" },
                { id: 169, nombre: "Jurassic World Evolution", precio: 8000, imagen: "images/aajwrps4.webp" },
                { id: 170, nombre: "The Evil Within 2", precio: 8000, imagen: "images/aatew2ps4.jpg" },
                { id: 199, nombre: "It takes two", precio: 10000, imagen: "images2/a.jfif" },
                { id: 200, nombre: "Hogwarts Legacy", precio: 5500, imagen: "images2/d.jfif" },
                { id: 201, nombre: "Need for Speed", precio: 5500, imagen: "images2/e.jfif" },
                { id: 202, nombre: "Unravel", precio: 3500, imagen: "images2/h.jfif" },
                { id: 223, nombre: "Dragonball Xenoverse", precio: 10000, imagen: "images2/i.jfif" },
                { id: 251, nombre: "Pes 2020 + Actualización", precio: 8990, imagen: "images4/xx.jpeg" },
                { id: 293, nombre: "Pack CTR Nitro Fueled + Crash N´ sane Trilogy", precio: 10000, imagen: "images6/a (1).jfif" },
                { id: 286, nombre: "Police Simulator Patrol Office", precio: 10000, imagen: "images6/a (6).jfif" },
                { id: 287, nombre: "Call of Duty Infinite Warfare", precio: 10000, imagen: "images6/a (8).jfif" },
                { id: 288, nombre: "Call of Duty Advanced Warfare", precio: 10000, imagen: "images6/a (2).jpg" },
                { id: 289, nombre: "Sekiro", precio: 9000, imagen: "images6/a (10).jfif" },
                { id: 290, nombre: "FC 26", precio: 8500, imagen: "images6/a (4).webp" },
                { id: 291, nombre: "Pre Orden GTA VI", precio: 59000, imagen: "images6/a (3).webp" },
                { id: 292, nombre: "Pre Orden FC 27", precio: 62000, imagen: "images6/a (6).webp" }
            ]
        },
        {
            nombre: "Juegos Nintendo Switch",
            productos: [
                { id: 31, nombre: "Snow bros Nick & Tom Special", precio: 12000, imagen: "images/snow bros.jpeg" },
                { id: 32, nombre: "Mario Kart 8 Deluxe", precio: 12000, imagen: "images/mario kart.jpeg" },
                { id: 237, nombre: "FC 26", precio: 15000, imagen: "images4/fc.webp" },
                { id: 238, nombre: "Terraria", precio: 20000, imagen: "images4/terraria.webp" },
                { id: 239, nombre: "Donkey Kong HD", precio: 21000, imagen: "images4/oo.jpg" },
                { id: 240, nombre: "Super Mario Jamboree", precio: 28000, imagen: "images4/pp.png" },
                { id: 241, nombre: "Lego Worlds", precio: 9500, imagen: "images4/aa.webp" },
                { id: 242, nombre: "Ghostbusters", precio: 9500, imagen: "images4/ss.webp" },
                { id: 243, nombre: "Sonic Frontiers", precio: 9500, imagen: "images4/dd.webp" },
                { id: 244, nombre: "Sonic Racing", precio: 9500, imagen: "images4/sonic.webp" },
                { id: 245, nombre: "Pokémon Escudo", precio: 16000, imagen: "images4/gg.webp" },
                { id: 246, nombre: "Captain Tsubasa", precio: 9500, imagen: "images4/hh.webp" },
                { id: 247, nombre: "Dragon Ball The Breakes", precio: 14000, imagen: "images4/jj.webp" },
                { id: 248, nombre: "Naruto Trilogy", precio: 15000, imagen: "images4/kk.jpg" },
                { id: 249, nombre: "Dragon Ball Fighters", precio: 18000, imagen: "images4/ll.jpg" },
                { id: 250, nombre: "Mario Rabbids", precio: 18000, imagen: "images4/mario.webp" }
            ]
        },
                {
            nombre: "Juegos Xbox",
            productos: [
                { id: 81, nombre: "WWE 2K24", precio: 14990, imagen: "images/wwe 2k24.jpg" },
                { id: 83, nombre: "Alan Wake II", precio: 14990, imagen: "images/alan wake II.jpg" },
                { id: 95, nombre: "Resident Evil 4 Remake", precio: 14000, imagen: "images/0RE 4.jpeg" },
                { id: 155, nombre: "Battlefield 4", precio: 4400, imagen: "images/battlefieldxbox.jpg" },
                { id: 156, nombre: "Watchdogs", precio: 4000, imagen: "images/watchdogsxbox.jpg" },
                { id: 157, nombre: "Overcooked Gourmet Edition", precio: 4000, imagen: "images/overcookedxbox.jpg" },
                { id: 158, nombre: "Tormented Souls", precio: 5000, imagen: "images/tormentedxbox.png" },
                { id: 159, nombre: "Ambulance Life", precio: 9000, imagen: "images/ambulancexbox.jpg" },
                { id: 160, nombre: "Rider Republic", precio: 9000, imagen: "images/aarrxbox.jpg" },
                { id: 161, nombre: "Call of Duty Black Ops 3 Zombies Chronicles", precio: 9800, imagen: "images/aacodboxbox.jpeg" },
                { id: 162, nombre: "Cyberpunk 77", precio: 14000, imagen: "images/aac77xbox.webp" },
                { id: 229, nombre: "WWE 2k26", precio: 35000, imagen: "images4/qqq.webp" },
                { id: 230, nombre: "CTR Nitro Fueled", precio: 8000, imagen: "images4/www.webp" },
                { id: 231, nombre: "Call of Duty WWII", precio: 8000, imagen: "images4/11.jpeg" },
                { id: 232, nombre: "Resident Evil Réquiem", precio: 25000, imagen: "images4/rr.jpg" },
                { id: 233, nombre: "Call of Duty Modern Warfare 2", precio: 8000, imagen: "images4/22.jpeg" },
                { id: 234, nombre: "Tony Hawk 1 y 2 Pack", precio: 8500, imagen: "images4/yy.webp" },
                { id: 235, nombre: "Sekiro", precio: 8500, imagen: "images4/uu.jpg" },
                { id: 236, nombre: "Dark Souls", precio: 6800, imagen: "images4/ii.webp" }
            ]
        },
        {
            nombre: "Software para Windows",
            productos: [
                { id: 41, nombre: "Microsoft Office 2024", precio: 7000, imagen: "images/office.png" },
                { id: 42, nombre: "Adobe Photoshop", precio: 5000, imagen: "images/photoshop.png" },
                { id: 43, nombre: "Adobe Illustrator", precio: 5000, imagen: "images/illustrator.png" },
                { id: 44, nombre: "Adobe Premiere", precio: 5000, imagen: "images/premiere.png" },
                { id: 45, nombre: "Adobe After Effects", precio: 5000, imagen: "images/after effects.png" },
                { id: 93, nombre: "Editor de PDF de por vida", precio: 5000, imagen: "images/0pdf.png" },
                { id: 94, nombre: "Avast Premiere Antivirus", precio: 5000, imagen: "images/0avast.png" },
                { id: 177, nombre: "Spotify", precio: 6000, imagen: "images/aaspoty2.png" }
            ]
        },
        {
            nombre: "Productos Varios",
            productos: [
                { id: 179, nombre: "Carcasa protectora Nintendo Switch", precio: 10990, imagen: "images5/1 (20).jpeg" },
                { id: 262, nombre: "Carcasa protectora Nintendo Switch", precio: 11990, imagen: "images5/1 (22).jpeg" },
                { id: 263, nombre: "Carcasa protectora Nintendo Switch", precio: 11990, imagen: "images5/1 (2).jpeg" },
                { id: 264, nombre: "Carcasa protectora Nintendo Switch", precio: 10990, imagen: "images5/1 (24).jpeg" },
                { id: 260, nombre: "Base de carga Joycons", precio: 11000, imagen: "images5/1 (21).jpeg" },
                { id: 278, nombre: "Mini Dock Portátil Nintendo Switch", precio: 10000, imagen: "images5/1 (18).jpeg" },
                { id: 279, nombre: "Mini Mando Nintendo Switch", precio: 10500, imagen: "images5/1 (19).jpeg" },
                { id: 261, nombre: "Mando PS4 y PC", precio: 14990, imagen: "images5/1 (23).jpeg" },
                { id: 265, nombre: "Base de carga mandos PS5", precio: 10000, imagen: "images5/1 (1).jpeg" },
                { id: 266, nombre: "Base de carga mandos PS4", precio: 10000, imagen: "images5/1 (3).jpeg" },
                { id: 267, nombre: "Parlante Alaxe", precio: 7500, imagen: "images5/1 (4).jpeg" },
                { id: 268, nombre: "Audífonos Xiaomi", precio: 10000, imagen: "images5/1 (6).jpeg" },
                { id: 269, nombre: "Mini Parlantes Phillips", precio: 8000, imagen: "images5/1 (5).jpeg" },
                { id: 270, nombre: "PlayStation 2 con Magia por USB", precio: 85000, imagen: "images5/1 (8).jpeg" },
                { id: 271, nombre: "PlayStation 3 con Magia", precio: 100000, imagen: "images5/1 (7).jpeg" },
                { id: 272, nombre: "Billetera One Piece", precio: 4500, imagen: "images5/1 (11).jpeg" },
                { id: 273, nombre: "Figura Luffy 12cm", precio: 9000, imagen: "images5/1 (16).jpeg" },
                { id: 274, nombre: "Figura Hollow Knight 11cm", precio: 10000, imagen: "images5/1 (13).jpeg" },
                { id: 275, nombre: "Figura Leon S. Kennedy 10cm", precio: 12000, imagen: "images5/1 (14).jpeg" },
                { id: 276, nombre: "Figura Link The Legend Of Zelda 12cm", precio: 12000, imagen: "images5/1 (15).jpeg" },
                { id: 277, nombre: "Figura Cloud Final Fantasy 22cm", precio: 12000, imagen: "images5/1 (17).jpeg" },
                { id: 278, nombre: "Juegos Originales PS3 Consulta por más", precio: 9990, imagen: "images5/1 (9).jpeg" },
                { id: 279, nombre: "Juegos Originales PS3 Consulta por más", precio: 9990, imagen: "images5/1 (10).jpeg" },
                { id: 280, nombre: "Juegos Originales PS3 Consulta por más", precio: 9990, imagen: "images5/1 (12).jpeg" }
                
                

            ]
        },
        {
            nombre: "Suscripciones Online",
            productos: [
                { id: 281, nombre: "PlayStation Plus Extra 3 Meses", precio: 15800, imagen: "images5/psplus.jfif" },
                { id: 282, nombre: "PlayStation Plus Extra 6 Meses", precio: 26000, imagen: "images5/psplus.jfif" },
                { id: 283, nombre: "PlayStation Plus Extra 1 Año", precio: 39500, imagen: "images5/psplus.jfif" },
                { id: 284, nombre: "Xbox Game Pass Premium 3 Meses", precio: 15000, imagen: "images5/xboxgamepass.jfif" },
                { id: 285, nombre: "Xbox Game Pass Premium 6 Meses", precio: 25000, imagen: "images5/xboxgamepass.jfif" },
                { id: 286, nombre: "Xbox Game Pass Premium 1 Año", precio: 39990, imagen: "images5/xboxgamepass.jfif" }
            ]
        }


    ];
    
    

    // Variables
    let carrito = [];
    let ultimoAgregado = null;
    const toastAnadido = new bootstrap.Toast(document.getElementById('toast-anadido'), { delay: 2000 });

    // Generar catálogo
    function generarCatalogo() {
        const accordion = document.getElementById('catalogoAccordion');
        
        categorias.forEach((categoria, index) => {
            const primera = index === 0;

            const accordionItem = document.createElement('div');
            accordionItem.className = 'accordion-item';
            
            const accordionHeader = document.createElement('h2');
            accordionHeader.className = 'accordion-header';
            accordionHeader.id = `heading${index}`;
            
            const accordionButton = document.createElement('button');
            accordionButton.className = primera ? 'accordion-button' : 'accordion-button collapsed';
            accordionButton.type = 'button';
            accordionButton.setAttribute('data-bs-toggle', 'collapse');
            accordionButton.setAttribute('data-bs-target', `#collapse${index}`);
            accordionButton.setAttribute('aria-expanded', primera ? 'true' : 'false');
            accordionButton.setAttribute('aria-controls', `collapse${index}`);
            accordionButton.textContent = categoria.nombre;
            
            accordionHeader.appendChild(accordionButton);
            
            const accordionCollapse = document.createElement('div');
            accordionCollapse.className = primera ? 'accordion-collapse collapse show' : 'accordion-collapse collapse';
            accordionCollapse.id = `collapse${index}`;
            accordionCollapse.setAttribute('aria-labelledby', `heading${index}`);
            
            const accordionBody = document.createElement('div');
            accordionBody.className = 'accordion-body';
            
            const row = document.createElement('div');
            row.className = 'row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4';
            
            categoria.productos.forEach((producto, pIndex) => {
                const col = document.createElement('div');
                col.className = 'col';
                
                const card = document.createElement('div');
                card.className = 'card h-100 producto-card reveal';
                card.style.transitionDelay = `${Math.min(pIndex, 11) * 22}ms`;
                
                const img = document.createElement('img');
                img.src = producto.imagen;
                img.className = 'card-img-top logos';
                img.alt = producto.nombre;
                img.loading = 'lazy';
                img.decoding = 'async';
                
                const cardBody = document.createElement('div');
                cardBody.className = 'card-body';
                
                const title = document.createElement('h5');
                title.className = 'card-title';
                title.textContent = producto.nombre;
                
                const precio = document.createElement('p');
                precio.className = 'precio card-text text-success fw-bold';
                precio.textContent = `$${producto.precio}`;
                
                const cantidadDiv = document.createElement('div');
                cantidadDiv.className = 'mb-3';
                
                const label = document.createElement('label');
                label.className = 'form-label';
                label.textContent = 'Cantidad:';
                label.setAttribute('for', `cantidad-${producto.id}`);
                
                const input = document.createElement('input');
                input.type = 'number';
                input.className = 'form-control cantidad-input';
                input.id = `cantidad-${producto.id}`;
                input.min = '1';
                input.value = '1';
                
                cantidadDiv.appendChild(label);
                cantidadDiv.appendChild(input);
                
                const btnAgregar = document.createElement('button');
                btnAgregar.className = 'btn btn-primary w-100';
                btnAgregar.textContent = 'Agregar al carrito';
                btnAgregar.onclick = () => {
                    agregarAlCarrito(producto.id);
                    const textoOriginal = btnAgregar.textContent;
                    btnAgregar.textContent = '\u2713 Agregado';
                    btnAgregar.classList.add('btn-added');
                    clearTimeout(btnAgregar._temporizador);
                    btnAgregar._temporizador = setTimeout(() => {
                        btnAgregar.textContent = textoOriginal;
                        btnAgregar.classList.remove('btn-added');
                    }, 1000);
                };
                
                cardBody.appendChild(title);
                cardBody.appendChild(precio);
                cardBody.appendChild(cantidadDiv);
                cardBody.appendChild(btnAgregar);
                
                card.appendChild(img);
                card.appendChild(cardBody);
                
                col.appendChild(card);
                row.appendChild(col);
            });
            
            accordionBody.appendChild(row);
            accordionCollapse.appendChild(accordionBody);
            
            accordionItem.appendChild(accordionHeader);
            accordionItem.appendChild(accordionCollapse);
            
            accordion.appendChild(accordionItem);
        });
    }

    // Agregar producto al carrito
    function agregarAlCarrito(idProducto) {
        const producto = categorias.flatMap(c => c.productos).find(p => p.id === idProducto);
        const cantidad = parseInt(document.getElementById(`cantidad-${idProducto}`).value) || 1;
        
        if (!producto) return;
        
        const productoEnCarrito = carrito.find(item => item.id === idProducto);
        
        if (productoEnCarrito) {
            productoEnCarrito.cantidad += cantidad;
        } else {
            carrito.push({
                ...producto,
                cantidad: cantidad
            });
        }
        
        ultimoAgregado = idProducto;
        
        // Mostrar mensaje
        toastAnadido.show();
        
        // Actualizar carrito
        actualizarCarrito();
    }

    // Actualizar vista del carrito
    function actualizarCarrito() {
        const tbody = document.getElementById('items-carrito');
        const totalElement = document.getElementById('total-carrito');
        
        tbody.innerHTML = '';
        
        if (carrito.length === 0) {
            const filaVacia = document.createElement('tr');
            filaVacia.innerHTML = '<td colspan="5" class="carrito-empty">Tu carrito está vacío</td>';
            tbody.appendChild(filaVacia);
            totalElement.textContent = '$0';
            return;
        }
        
        let total = 0;
        
        carrito.forEach(item => {
            const subtotal = item.precio * item.cantidad;
            total += subtotal;
            
            const tr = document.createElement('tr');
            tr.className = item.id === ultimoAgregado ? 'row-new' : '';
            
            const tdProducto = document.createElement('td');
            tdProducto.innerHTML = `${item.nombre}`;
            
            const tdPrecio = document.createElement('td');
            tdPrecio.textContent = `$${item.precio}`;
            
            const tdCantidad = document.createElement('td');
            tdCantidad.textContent = item.cantidad;
            
            const tdSubtotal = document.createElement('td');
            tdSubtotal.textContent = `$${subtotal}`;
            
            const tdAcciones = document.createElement('td');
            const btnEliminar = document.createElement('button');
            btnEliminar.className = 'btn btn-danger btn-sm';
            btnEliminar.innerHTML = '<i class="fas fa-trash"></i>';
            btnEliminar.onclick = () => eliminarDelCarrito(item.id);
            tdAcciones.appendChild(btnEliminar);
            
            tr.appendChild(tdProducto);
            tr.appendChild(tdPrecio);
            tr.appendChild(tdCantidad);
            tr.appendChild(tdSubtotal);
            tr.appendChild(tdAcciones);
            
            tbody.appendChild(tr);
        });
        
        totalElement.textContent = `$${total}`;
        ultimoAgregado = null;
    }

    // Eliminar producto del carrito
    function eliminarDelCarrito(idProducto) {
        carrito = carrito.filter(item => item.id !== idProducto);
        actualizarCarrito();
    }

    // Enviar pedido por WhatsApp
    function enviarPedidoWhatsApp() {
        if (carrito.length === 0) {
            alert('El carrito está vacío');
            return;
        }
        
        const numeroWhatsApp = '56940347452'; // Reemplaza con tu número real
        let mensaje = 'Hola, quisiera comprar los siguientes artículos:%0A%0A';
        
        carrito.forEach(item => {
            mensaje += `- ${item.nombre} (Cantidad: ${item.cantidad}, Precio unitario: $${item.precio})%0A`;
        });
        
        const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
        mensaje += `%0ATotal: $${total}`;
        
        const url = `https://wa.me/${numeroWhatsApp}?text=${mensaje}`;
        window.open(url, '_blank');
    }

    // Event listeners
    document.getElementById('enviar-whatsapp').addEventListener('click', enviarPedidoWhatsApp);

    // Estado inicial del carrito
    actualizarCarrito();

    // Inicializar catálogo al cargar la página
    generarCatalogo();

    // Buscador por nombre (filtra en todas las categorías, sin distinguir acentos ni mayúsculas)
    const buscador = document.getElementById('buscador');
    const sinResultados = document.getElementById('sin-resultados');
    const consultaTexto = document.getElementById('consulta-texto');
    const normalizar = (texto) => texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    function filtrarCatalogo() {
        const consulta = normalizar(buscador.value.trim());
        const items = document.querySelectorAll('#catalogoAccordion .accordion-item');
        let encontrados = 0;

        items.forEach(item => {
            const columnas = item.querySelectorAll('.col');
            let coincidencias = 0;

            columnas.forEach(col => {
                const titulo = col.querySelector('.card-title');
                const coincide = !consulta || normalizar(titulo.textContent).includes(consulta);
                col.style.display = coincide ? '' : 'none';
                if (coincide) coincidencias++;
            });

            if (consulta) {
                item.style.display = coincidencias > 0 ? '' : 'none';
                if (coincidencias > 0) {
                    item.querySelector('.accordion-collapse').classList.add('show');
                    const btn = item.querySelector('.accordion-button');
                    btn.classList.remove('collapsed');
                    btn.setAttribute('aria-expanded', 'true');
                    encontrados += coincidencias;
                }
            } else {
                item.style.display = '';
            }
        });

        if (consulta) {
            sinResultados.hidden = encontrados > 0;
            consultaTexto.textContent = buscador.value.trim();
        } else {
            sinResultados.hidden = true;
        }
    }

    buscador.addEventListener('input', filtrarCatalogo);

    // Aparición suave de las tarjetas al hacer scroll
    const tarjetas = document.querySelectorAll('.producto-card.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entradas) => {
            entradas.forEach(entrada => {
                if (entrada.isIntersecting) {
                    const tarjeta = entrada.target;
                    tarjeta.classList.add('is-visible');
                    observer.unobserve(tarjeta);
                    setTimeout(() => { tarjeta.style.transitionDelay = ''; }, 500);
                }
            });
        }, { threshold: 0.1 });
        tarjetas.forEach(tarjeta => observer.observe(tarjeta));
    } else {
        tarjetas.forEach(tarjeta => tarjeta.classList.add('is-visible'));
    }

    // Encabezado compacto y botón de volver arriba al hacer scroll
    const header = document.querySelector('.title-container');
    const backToTop = document.getElementById('back-to-top');
    const actualizarScroll = () => {
        const y = window.scrollY;
        header.classList.toggle('scrolled', y > 60);
        backToTop.classList.toggle('show', y > 400);
    };
    window.addEventListener('scroll', actualizarScroll, { passive: true });
    actualizarScroll();

    backToTop.addEventListener('click', () => {
        const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reducido ? 'auto' : 'smooth' });
    });
});
