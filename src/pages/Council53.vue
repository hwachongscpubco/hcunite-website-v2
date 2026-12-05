<!--
  Council53.vue — the 53rd HCSC council page. `councillors`
  below is a hand-maintained object of { committeeName: { councillorName:
  { position, description } } }; CouncilCommittee.vue turns each
  committee into a grid of portraits (see src/pages/README.md for the
  full format and the image-naming convention it depends on).
-->
<script setup>
import CouncilCommittee from '../components/CouncilCommittee.vue'
import CouncilYears from '../components/CouncilYears.vue'
import PageHero from '../components/PageHero.vue'

const councillors = {
  "NSE": {
    "Zhou Ruiyu": {
      "position": "President, EleCo NSE Attaché",
      "description": "as a huuuuuuuuuge food lover (spice tolerance unfortunately capped @ mala 微辣 🌶️ 🫠) who Never Stops Eating 🍽️, i hope that one day, i will not eat to live, but live to eat 😋 hmm...heard that HCSC restaurant's got its 53rd batch of chefs 😮, maybe i should try out what they have in store 🤩🤩🤩"
    },
    "Huang An": {
      "position": "Vice President, TDCo NSE Attaché",
      "description": "HELLOHELLOHELLO🙀"
    },
    "Ta Hieu Anh Justin": {
      "position": "General Secretary, MAFCo NSE Attaché",
      "description": "goooood morning hwa chong! as one of council's resident Google Sheets demons 👿, i help the council serve you better by making the lives of our councillors just that bit easier, and more meaningful🌻, while making sure to never study enough 🤓 hey, who just made that lame joke from the bridge 🌉? i bet i could do better..."
    },
    "Zheng Yongjie Andy": {
      "position": "General Secretary, O1Co NSE Attaché",
      "description": "Goooood morning Hwa Chong! I'm Andy, one of your Groggy Sunrise Mumblers! I'm here to make your every morning a tad cheerier and brighter. But it's not just the mornings: I'll never sleep on your needs, and alongside NSE and the Council, we're working to improve every facet of student life in Hwach!"
    },
    "Guo Zijia": {
      "position": "General Treasurer, OHCo NSE Attaché",
      "description": "wassupp everyone, its mr money man 💵🧍‍♂️! always here to put a smile on your face and put some bucks in your initiatives 💰💰💰, to put up the bestest awesomest display of memories for everyone to treasure🌟! psst what food do you wanna munch btw, i'm filling in the order form for the next event's buffet rn too! 😋💳"
    }
  },
  "EcaCo": {
    "Ayden Huang Deye": {
      "position": "President of Green Council, O1Co Member",
      "description": "Hi Hwa Chong! I'm Ayden :D You could say I’m pretty WELL-ROOTED in Green Council 😌🌳I’m here to BRANCH out some amazing ideas, PLANT some excitinggg plans, and hopefully GROW a few wonderfulz memories along the way with my dearest EATTTTcaco🌱🤭 . Also im definitly the TALLEST in ecaco no cap 😝"
    },
    "Li Ruizhe": {
      "position": "President of Students’ National Education Council (SNEC), OHCo Member",
      "description": "Wise men need no introductions."
    },
    "Aw Le Yu, Delroy": {
      "position": "President of Values-In-Action Council (VIAC), OHCo Member",
      "description": "Helloooo! I am Delroy, the President of VIAC!🩵 When I am not serving the community, xu thong says he nutmegged me and scored a banger. I'm the best football player in ECACO"
    },
    "Tan Lee Meng Leon": {
      "position": "Vice President of Green Council, MAFCo Member",
      "description": "HEELLOO everybodyy, I'm Leon 🤩🤩 are you still finding your love for the ENVIRONMENT? 🌳🌳 well, you can always find me at the thrift store collecting and packing old clothes 😆😆hmmm…although i might not be the tallest in ecaco, but im the second widest 🤠"
    },
    "Huang Yixin": {
      "position": "Vice President of Students’ National Education Council (SNEC), EleCo Member",
      "description": "Helloo Hwa Chong!! I'm Yixin and the luckiest pup 🍀🍀 When i'm not SNEC-ing ❤️, you can find me sleeping in the SNIAC room 💤 Also, just to clear up some misconceptions. I am, in fact, the TALLEST member in ECACo 😊"
    },
    "Hu Anbo": {
      "position": "Vice President of Values-In-Action Council (VIAC), TDCo Member",
      "description": "anbo is very shy and has nothing much to say 🫣 but you can count on him to brighten your day 🩵 !"
    },
    "Zhou Ruiyu": {
      "position": "NSE Attaché, EleCo NSE Attaché",
      "description": "wassupppppp Hwa Chong? the sky ☁️? nope, it's me Ruiyu (or otherwise known as the NSE Attaché/Minutes Taker/SC Chair/SC Secretary-Treasurer of ECACo) and most definitely the tallest in ECACo (sitting at 169km) other than scheduling Work Sessions (100% true), you can always find me eating/cycling across Singapore together with ECACo ❤️🩵💚"
    }
  },
  "PubCo": {
    "Lew Xuan Yi": {
      "position": "PubCo Chairperson, OHCo ExCo Attaché",
      "description": "Serving Size: Xuan Yi 6ft7 har har har\nTotal Coolness: 67%\nCalories: 6️⃣7️⃣\nNutrition Grade OH: OPEN (open..house?🏠) to bring lots of Vitamin XY to YOU!"
    },
    "Wong Yi Xuan": {
      "position": "PubCo Secretary-Treasurer, PromCo Member, O1Co Member",
      "description": "Serving Size: Yi Xuan 7ft6\nTotal Creativity: 10000^67\nCalories: 1\nNutrition Grade A: Lots of Vitamin YX to bring you"
    },
    "Zheng Yongjie Andy": {
      "position": "NSE Attaché, O1Co NSE Attaché",
      "description": "Serving Size: Andy 21222kg \nTotal Swag: 90%\nCalories: 59022578755\nNutrition Grade A: Lots of Vitamin ND to bring you updates, posts and saturated hype for events worth showing up for (O1derful...?)"
    },
    "Amelin Goh Yi Lit": {
      "position": "PubCo Member, TDCo Member, EleCo Member",
      "description": "Serving Size: Amelin everyday  \nTotal muscle: 0.01%\nCalories: 904040\nNutrition Grade A: Lots of vitamin D to bring smiles to all 🌞"
    },
    "Chong Jun Hui": {
      "position": "PubCo Member, TDCo Member, OHCo Secretary-Treasurer",
      "description": "Serving Size: Jun Hui 50ft \nTotal Awesomesauce: 80% \nCalories: 714 ++++ open because OPEN HOUSEEEE 🏠\nNutrition Grade A: Lots of Vitamin JH to bring you"
    },
    "Kay Yu Feng Alden": {
      "position": "PubCo Member, TDCo Chairperson, OHCo Member",
      "description": "Serving Size: Alden +5cm\nTotal amazingness: 1000%\nCalories: 0\nNutrition Grade A: Lots of Vitamin D to bring you smiles!"
    },
    "Klaus Lucas Yeo": {
      "position": "PubCo Member, MAFCo Member, EleCo Member",
      "description": "Serving Size: Klaus +70rp\nTotal Charisma: 91.67%\nCalories: 1644\nNutrition Grade A: Lots of Vitamin K to bring you all the aurafull pics and clips your hearts' desire!"
    },
    "Lin Qin Yong": {
      "position": "PubCo Member, MAFCo Secretary-Treasurer, O1Co Member",
      "description": "Serving Size: Qin Yong 67kg\nTotal Coolness: 5000%\nCalories: 987654321 👅\nNutrition Grade A: Lots of Vitamin Q to help you light up the skies!! 🥮💎🔎🌟💫"
    },
    "Ng Xu Thong": {
      "position": "PubCo Member, PromCo Secretary-Treasurer, O1Co Member",
      "description": "Serving Size: Xu Thong 1ft6\nTotal Goofiness: 99%\nCalorie: 1\nNutrition Grade F: randomly conks out, but not like Peilin since he’s always locked in watching PSG because he supported them because of brawl stars (??)"
    },
    "Tay Yu Xin": {
      "position": "PubCo Member, MAFCo Member, OHCo Member",
      "description": "Serving Size:  Yuxin +🐟🐟\nTotal Rizz: 1236789% 😻\nCalories: 6.67 x 10^-11 🌏\nNutrition Grade A: Lots of Vitamin Y to help you find your YHwach! 💛❤️"
    }
  },
  "SnR": {
    "Li Xiyuan": {
      "position": "SnR Chairperson, O1Co ExCo Attaché",
      "description": "Rawrrr. Grrrrrr. I'm hungry. When I'm not snacking-and-roaring, I do some SnR work with my favourite people! Also, I think it says my name up there but uh if not, hi I'm Xiyuan btw 😛 Have an O1derful day ahead yay!"
    },
    "Soh Shao Ming": {
      "position": "SnR Secretary-Treasurer, MAFCo Member, OHCo Member",
      "description": "shao ming loves every little moment spent with his family, friends, and himself (except when he sleeps and regrets afterwards) 🥸🥸"
    },
    "Huang An": {
      "position": "NSE Attaché, TDCo NSE Attaché",
      "description": "HEYYY HWA CHONG!!🙌👏My council journey begin the best way possible with 7am mornings & picnics 🌅with my PuppyBuddies🐶🐾, then 11pm calls💤💤 & proposal grinds with my NSE thereafter muuuuchhh smiling-and-rabbling 🤑🤠with sneakySnR <3!, there’s only so much one person can do 🙋‍♀️but I know will be giving my all and the other 49 who will too🙋‍♀️🙋‍♂️👥🫂🧑‍🧑‍🧒🧑‍🧑‍🧒‍🧒🥷🏿"
    },
    "Aaron Tan Rui Ze": {
      "position": "Apollo Faculty Head, O1Co Member",
      "description": "MOOOO!! 🐮☀️ wait… is that soup and rice i smell? 😤 an avid lover of all things yellow and bovine, you'll find me flipping rocks 🛘, prancing in the meadows of O1 ❤️🌳, or lighting it up with Apollo 💛🤩 hey xuanling, what do you call a cow in an earthquake…? 🤔"
    },
    "Fu Xuanling": {
      "position": "Apollo Deputy Faculty Head, PromCo Member",
      "description": "MOOOO!! 💛🍿 I love summers and relaxing ☀️🤩  and if you don't find me in my yellow yellow Fac Comm💛☀️, you'll probably see me sleeping 💤 or scrolling 🫰🏻🩷 hey aaron, its called a MILLKKSHAKEE 🍹🍹 HAHAHAHAHA"
    },
    "Li Shanglin": {
      "position": "Ares Faculty Head, MAFCo Member",
      "description": "konnichiwassup econs takers… who dares challenge the god of waiting for your gst to end 🧙‍♂️? you'll probably catch me Sauntering and Roaming around the school with our FIERY ❤️‍🔥 ares fc, but i'm always open to a nap 😴 anywhere…"
    },
    "Chiow Pei Ling": {
      "position": "Ares Deputy Faculty Head, O1Co Member",
      "description": "HAYY 👋🏻 there everyone 🐴 !!!! be it Sunshine or Rain, you can ALWAYS catch me FOAL-ing 🐎🐎 around with my a-NEIGH-zing ARES FC ❤️❤️🔥🔥!!! otherwise, ill probably be snoozing 😴, catching up with my favourite 🅾️1️⃣ buddies, or enjoying 😛 my favourite period of the day, econs📈📈💵💵!"
    },
    "Lee Wai Cheng, Joven": {
      "position": "Artemis Faculty Head, O1Co Member",
      "description": "Hi lol. as the tallest fac head and the coolest puppy buddy, id like to believe im always on the grind but sometimes i slack and relax :("
    },
    "Brandon Lee Zhi Heng": {
      "position": "Artemis Deputy Faculty Head, TDCo Member",
      "description": "heyyo im brandon! other than working with my favourite artemis GOAT faccomm 💙🐺, you can find me arranging letters for TD 🧑‍🏫, or Searching n Rescuing for any trouble in school! glad I could help to make you smile 😁🤓😛"
    },
    "Chua Ya Ting": {
      "position": "Athena Faculty Head, O1Co Member",
      "description": "helloooo! if you see some Short and Restless girl always moving around to find her Faccomm members... that's probably me 🪜 (delroy is supposedly taller than peilin, ya ting and xuthong added up 😯🤥) and dont be surprised if you hear enyating saying the same sentence (#soulsista 💚👯‍♀️)"
    },
    "Chin Si Yu Enya": {
      "position": "Athena Deputy Faculty Head, OHCo Member",
      "description": "heeeeeellooo! anyone say Skittles and Rainbows 🌈 ?! that was probably me ngl...😛! youll either find me munching away on a chocolate waffle or with faccomm (or munching away on a chocolate waffle with faccomm! 😆🧇) anyways, dont be surprised if you see enyating running around school together 🏃‍♀️ (#syncedup 💚🦉)"
    }
  },
  "SECCo": {
    "Rachel Ng": {
      "position": "SECCo Chairperson, PromCo ExCo Attaché",
      "description": "so many pesky flies buzzing around these days…🪰anywaysss im rachel😝🫰the BOSS who kinda maybe possibly likes choc waffles🍫🧇 at this point i should just buy a waffle machine and im ONLY making choc waffles (no stinky blueberry cheese waffles🚫) (っ˘ڡ˘ς) actually a choc waffle dessert bar for prom doesn’t sound that bad either…😙🤩"
    },
    "Chen Peilin": {
      "position": "SECCo Secretary-Treasurer, MAFCo Member, EleCo Member",
      "description": "BOSS要一个蓝莓芝士waffle谢谢！GOOD 11.05pm im peilin and blueberry and cheese waffle is literally SO MUCH BETTER than chocolate waffle idk what are rachel and justin on……..ヽ(ಠ_ಠ)ノ 😵‍💫 also apparently ya ting is 3 receipts tall? 🧍‍♀️🧾🧾🧾"
    },
    "Ta Hieu Anh Justin": {
      "position": "NSE Attaché, MAFCo NSE Attaché",
      "description": "BOSS CAN BUY ME CHOCOLATE WAFFLE PLS 😋 gooooood morning hwa chong! im justin and blueberry and cheese waffle gotta be the weirdest combo of all time idk what my other igmmsoy dance partner is on... ( ˃` ⩌ ´˂ ) 🙄 oh my  😱 i just finished wiring my lanterns 🏮and saw some rabbits run past me 🐰must have been the ones lea let out for MAF 🥮..."
    },
    "Oxley Sun Zhi Yuan": {
      "position": "Song I/C, TDCo Secretary-Treasurer, EleCo Member",
      "description": "ONE CHOCOLATE WAFFLE WITH EXTRA CHOCOLATE PLEASE. 🍫 🍫  I ammmmmm Oxley your song Ic (ง ͠° ͟ل͜ ͡°) ง 🎶 🎵 Here to serenade you through the school years! 🏫 🏫The other day i picked up some earplugs and it was playing \"大人中\" turns out they belonged to karrong silly me! 😛 🎧"
    },
    "Ng Kar Roong": {
      "position": "Song I/C, PromCo Member, EleCo Member",
      "description": "ONE CHOCOLATE WAFFLE PLS THANK YOU BOSS🍫🙌 HELLOOOO im kar roong (^o^)🫰🫰 your song icccccc🎶🎹🎸 here to bring SchOOl spirit and more little moments to call HC home🏫🔥 That day I picked up some earplugs and it was playing “end of beginnings” turns out it was oxley’s earplugs🤔🎧"
    },
    "Shell Heng": {
      "position": "Dance I/C, PromCo Member, EleCo Member",
      "description": "BOSS CHOCOLATE WAFFLE PLEASEEE! 🍫🧇 HELLOOO i'm shell 🐚, your shorter dance ic and i'm here to help you right in left in forward 2 3 up back 2 3 up your way in hwachong and i'd probably say i love school spirit 🙆‍♀️ as much as choc waffles (っ˘ڡ˘ς) #dic4lyfe"
    },
    "Anastasia Yang Rui Yan": {
      "position": "Dance I/C, PromCo Member, O1Co Member",
      "description": "whatsgood 阿姨 (with rizz) i got my mind set on your blueberry waffles extra 脆 🤤🫐 hi i'm anastasia, your taller dance ic who loves to brazil and renegade as much as she loves SECCOO ꉂ(˵˃ ᗜ ˂˵) 💝#dic4lyfe #justice4dics"
    },
    "Gisele Loi Yan Tong": {
      "position": "Cheer I/C, MAFCo Member, O1Co Chairperson",
      "description": "YO BOSS blueeeeberry cheese waffle please!! 🫐 I'm gisele, your cheer ic 📣, ready to bring the 🗣️BEST ENERGY🗣️ out there to you! I love love loveeee school spirit 💗👚★~(◡‿◡✿), hopefully you think its O1derful too!!! 🤩😝"
    },
    "Lim Ping Hwee": {
      "position": "Cheer I/C, PromCo Member, EleCo Chairperson",
      "description": "helloheelloo one peanut butter🥜 waffle please!! ٩(ˊᗜˋ*)و i'm ping hwee, the other cheer ic (w chic📣) and i cant wait to hear everyone roar during tnf next year 🤤 anyone else looking forward to the 54th HCSC? 👀"
    },
    "Chong Kate Lynn, Lea": {
      "position": "Student Engagement Coordinator, MAFCo Chairperson, OHCo Member",
      "description": "HELLOBELLO one blueberry cheese waffle please 谢谢老板! i’m leeeeeeaaaa, aka lea…! ( ˶°ㅁ°) !! 🤡 im the tougher SNC 🤪🤗 always hoping our lame jokes bring a smile to your face 😸, and i’m still chasing the rabbits that ran away during MAF 🐇🥮 but now ocean’s gotta chase me… toodalooooo my cool but not-as-tough bestie! 🏃‍♀️🥶🥶"
    },
    "Ong Shi Han": {
      "position": "Student Engagement Coordinator, TDCo Member, OHCo Chairperson",
      "description": "BOSS ONE CHOCOLATE WAFFLE PRATA PLS! heeello 😳 i’m shihan, aka ocean! ( ˶˘ ³˘)♡ 🌊 i’m the coolER SNC 🆒 and i am OPEN… (OPEN 🏠???) as in, open to bringing smiles everyday!! 🩷 YO where’s my super-duper-uber-tuff partner. oh man. my tough but not-as-cool bestie ran off without me 🫩💔"
    }
  },
  "WelCo": {
    "Au Wai": {
      "position": "WelCo Chairperson, MAFCo ExCo Attaché",
      "description": "HELLOBELLO! I am boss bear wai from welco🧸, and i absolutely love seeing you SMILE! 😃😁 I was somewhere between giving warm hugs🫂and stringing lanterns🏮when i saw a fish balancing 🐟 and a small bear skipping away 🐻. He said he's headed to sentosa...?"
    },
    "Mike Amadeus Santoso": {
      "position": "WelCo Secretary-Treasurer, MAFCo Member, OHCo Member",
      "description": "HELLO! i'm mike, wishing you a sunny day ahead from sentosa! ☀️🏝️😁 i was just tryna get the music started here on the dance floor🕺when i saw a figure moving through the trees.. 🦧 where could he possibly be going?"
    },
    "Guo Zijia": {
      "position": "NSE Attaché, OHCo NSE Attaché",
      "description": "WASSUP everyone, I'm Zijia! Was just swinging about the lush forests of Sentosa 🌴 finding lil moments of happiness 🤗 to bring everyone and open treehouses 🏡 to explore when I saw a knight in shining armour in the distance. 🛡️🏰 Who can that be...? 🧐"
    },
    "Gerard Chua Wei Yang": {
      "position": "WelCo Member, PromCo Member, EleCo Member",
      "description": "Hark! Who dares summon the knight of the realm? ♞ It is I, Sir Gerard of the Common Room 🤺; making this dwelling, a place worth wanting. 😝 By my steel and valour, this shall be OUR kingdom tonight! 🏰🦄 Lo, I hear Jeff's son goes forth! 🤴🐎"
    },
    "Lee Sian Hon, Jefferson": {
      "position": "WelCo Member, MAFCo Member, O1Co Secretary-Treasurer",
      "description": "Hi I’m Jeff’s son! 🙇🏻‍♂️ Unlike my name, I am hon-est-lee (honestly) not sian to care for your welfare 🫰❤️ Busy getting ready to make o1-derful friendship bracelets with jefferdaughter and more dad jokes for my WelCo family! 😂🤗 Heard Sir Gerard is protecting the common room🐎🛡️I wonder what’s Xinrui is doing? 👀"
    },
    "Li Xinrui": {
      "position": "WelCo Member, TDCo Member, EleCo Member",
      "description": "Heyyy I'm Xinrui! I was just eating my mac and cheese, double cheeseburger, cheesy fries, cheesy seven pizza when I suddenly heard the unsettling rustle of paper near me…wonder what that could be? 🗯️ ⁉️"
    },
    "Rachel Neo Tze-En": {
      "position": "WelCo Member, TDCo Member, EleCo Secretary-Treasurer",
      "description": "Hi everyone, I'm Rachel! 👋 Was just on my way to format HwachNotes📝 with Tiffany, but why do I see her snooping around 👀 the common room in the dark... 🤔🧐"
    },
    "Tiffany Luu": {
      "position": "WelCo Member, MAFCo Member, OHCo Member",
      "description": "hii guys! i'm tiffany and i looove welco, the best hub of positivity and bear hugs so that studies never become over(bear)ing. ooh, nighttime has come, gotta hibernate now before the bright moonlit sky leaves with the autumn breeze. wait, what's that card-shuffling sound i hear in the corner?"
    },
    "Wong BoHui": {
      "position": "WelCo Member, PromCo Member, O1Co Member",
      "description": "Hellos! I’m BoHui, and I like cooking 🍳 and cheese 🧀  — cooking up exciting post promos initiatives and making cheesy puns! Hey look, its the Northern Lights!"
    },
    "Wong Shi Qi, Aurora": {
      "position": "WelCo Member, TDCo Member, O1Co Member",
      "description": "hey guys!!! i'm aurora! when i sleep, i dream of welco's 2027 talent showcase💃calling my name 😍🙏. giving you the stage to be the star⭐️ you've always been is definitely my affair, always excited to see everyone shine🌟!!! yo lowk see yifei performing, and bro she's aura farming.. how is she able to do work-life balance so well?"
    },
    "Yu Yifei": {
      "position": "WelCo Member, PromCo Chairperson, EleCo Member",
      "description": "Hellooo I'm Yifei! I have the perfect balance ⚖️ between managing an academic website 📚 and a night in flowers and music 🥂! I've seen some great moves by Aurora 💃 on the dance floor! Looking forward to what the Big Boss Bear 🕶️🧸 gotta offer..."
    }
  }
}

</script>

<template>

<!-- hero section -->
    <PageHero image="/images/53rd/53rd_HCSC.jpg" alt="The 53rd Students' Council" position="50% 60%" />

    <div class="page-body">
    <CouncilYears />

    <section class="split">
        <h2>The 53rd Students' Council</h2>
        <div class="split-text">
            <p>
                (FROM LEFT TO RIGHT)
                <br><br>Front Row:
                <br>
                Mr Edwin Zheng Zhehong (Teacher Advisor);
                Mr Koh Eng Chye Frederick (Teacher Advisor);
                Mr Joshua Teo (Teacher Advisor);
                Ms Lim Miau Teng Cheryl;
                Zhou Ruiyu;
                Mr Lee Peck Ping (Principal);
                Huang An;
                Ms How Lai Yin Deborah (Deputy Principal (College));
                Mr How Hung Kin (Teacher Advisor);
                Ms Tee Su Yin (Teacher Advisor);
                Dr Sin Yee Theng (Teacher Advisor);
                <br><br>Second Row:
                <br>
                Au Wai;
                Aw Le Yu, Delroy;
                Ayden Huang Deye;
                Zheng Yongjie Andy;
                Li Ruizhe;
                Lew Xuan Yi;
                Guo Zijia;
                Ta Hieu Anh Justin;
                Li Xiyuan;
                Rachel Ng;
                <br><br>Third Row:
                <br>
                Lin Qin Yong;
                Oxley Sun Zhi Yuan;
                Li Shanglin;
                Wong Yi Xuan;
                Lee Wai Cheng, Joven;
                Chen Peilin;
                Soh Shao Ming;
                Tan Lee Meng Leon;
                Lim Ping Hwee;
                Kay Yu Feng Alden;
                Ng Xu Thong;
                Gerard Chua Wei Yang;
                Wong BoHui;
                Hu Anbo;
                <br><br>Fourth Row:
                <br>
                Wong Shi Qi, Aurora;
                Mike Amadeus Santoso;
                Rachel Neo Tze-En;
                Li Xinrui;
                Shell Heng;
                Ong Shi Han;
                Chin Si Yu Enya;
                Tay Yu Xin;
                Fu Xuanling;
                Tiffany Luu;
                Chua Ya Ting;
                Klaus Lucas Yeo;
                <br><br>Last Row:
                <br>
                Amelin Goh Yi Lit;
                Ng Kar Roong;
                Chiow Pei Ling;
                Chong Kate Lynn, Lea;
                Brandon Lee Zhi Heng;
                Anastasia Yang Rui Yan;
                Lee Sian Hon, Jefferson;
                Aaron Tan Rui Ze;
                Huang Yixin;
                Chong Jun Hui;
                Yu Yifei;
                Gisele Loi Yan Tong;
            </p>
        </div>
    </section>

    <div class="section-divider"></div>

    <section class="split">
        <h2>A message from the 53rd...</h2>
        <div class="split-text">
            <p>
                Hi everyone! We’re the 53rd Hwa Chong Students’ Council (HCSC)!
                <br><br>We are a passionate cohort of 50 Councillors who are privileged
                to have received the mandate from our peers to serve our school, and more importantly, our student body.
                <br><br>Since its inception in 1974, the Council has strived to make the JC experience a memorable one
                for every student through building a home for all right here in Hwa Chong.
                As leaders, we endeavour to be the voice that represents you – the students.
                We do so through our commitment to carry out our responsibilities to the best of our ability,
                working as one for the interest of the school, and the welfare of the students.
            </p>
        </div>
    </section>

    <div class="section-divider"></div>

    <section class="split">
        <h2>Our Committees</h2>
        <div class="split-text">
            <p>
                The HCSC consists of the Executive Committee, the 5 Standing Committees (SC), and the 6 Working Committees (WC).
                Headed by the Non-Standing Executive Committee (NSE), the 5 SCs work together over their 2 Council Terms to best serve the students and their needs, in their differently unique aspects.
                <br><br>The 5 SCs consist of: the Extended Council Attaché Committee (ECACo), the Publications and Publicity Committee (PubCo), the Student Engagement and Culture Committee (SECCo),
                the Social and Relations Committee (SnR), and the Welfare Committee (WelCo).
                <br><br>The 6 WCs serve to organise 6 Working Events, namely Teachers’ Day (TDCo), Mid-Autumn Festival (MAFCo), Prom Night (PromCo),
                Open House (OHCo), Orientation (O1Co), and Elections (EleCo).
                Each WC consists of its elected Chairperson, Secretary-Treasurer, ExCo Attaché, and members.
            </p>
        </div>
    </section>

    <div class="section-divider"></div>

    <section>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            <div class="flex flex-col">
                <img class="w-full aspect-3/2 object-cover" src="/images/53rd/53rd_NSE.jpg" alt="NSE" loading="lazy">
                <h3 class="mt-4">NSE</h3>
                <button type="button" @click="$refs.nse.scrollIntoView({ behavior: 'smooth' })" class="text-link self-start mt-3">View</button>
            </div>
            <div class="flex flex-col">
                <img class="w-full aspect-3/2 object-cover" src="/images/53rd/53rd_EcaCo.jpg" alt="ECACo" loading="lazy">
                <h3 class="mt-4">ECACo</h3>
                <button type="button" @click="$refs.ecaco.scrollIntoView({ behavior: 'smooth' })" class="text-link self-start mt-3">View</button>
            </div>
            <div class="flex flex-col">
                <img class="w-full aspect-3/2 object-cover" src="/images/53rd/53rd_PubCo.jpg" alt="PubCo" loading="lazy">
                <h3 class="mt-4">PubCo</h3>
                <button type="button" @click="$refs.pubco.scrollIntoView({ behavior: 'smooth' })" class="text-link self-start mt-3">View</button>
            </div>
            <div class="flex flex-col">
                <img class="w-full aspect-3/2 object-cover" src="/images/53rd/53rd_SecCo.jpg" alt="SECCo" loading="lazy">
                <h3 class="mt-4">SECCo</h3>
                <button type="button" @click="$refs.secco.scrollIntoView({ behavior: 'smooth' })" class="text-link self-start mt-3">View</button>
            </div>
            <div class="flex flex-col">
                <img class="w-full aspect-3/2 object-cover" src="/images/53rd/53rd_SnR.jpg" alt="SnR" loading="lazy">
                <h3 class="mt-4">SnR</h3>
                <button type="button" @click="$refs.snr.scrollIntoView({ behavior: 'smooth' })" class="text-link self-start mt-3">View</button>
            </div>
            <div class="flex flex-col">
                <img class="w-full aspect-3/2 object-cover" src="/images/53rd/53rd_WelCo.jpg" alt="WelCo" loading="lazy">
                <h3 class="mt-4">WelCo</h3>
                <button type="button" @click="$refs.welco.scrollIntoView({ behavior: 'smooth' })" class="text-link self-start mt-3">View</button>
            </div>
        </div>
    </section>

    <div class="section-divider"></div>

    <section ref="nse">
        <img src="/images/53rd/53rd_NSE_main.jpg" alt="The Non-Standing Executive Committee (NSE)" loading="lazy" class="w-full max-h-[80vh] object-cover object-[50%_25%]">
        <div class="split mt-10">
            <h2>The Non-Standing Executive Committee (NSE)</h2>
            <div class="split-text">
                <p>
                    As the core body in the Executive Committee, the Non-Standing Executive Committee is responsible for
                    steering the council direction, while pushing boundaries to lead the council to greater heights.
                    On an individual level, the committee is committed to supporting each and every councillor to pursue their passions,
                    and partner them in their council journey ahead.
                </p>
            </div>
        </div>
        <div class="mt-14">
            <CouncilCommittee :committee="councillors['NSE']" council="NSE" year="53rd" />
        </div>
    </section>

    <div class="section-divider"></div>

    <section ref="ecaco">
        <img src="/images/53rd/53rd_EcaCo_main.jpg" alt="The Extended Council Attaché Committee (ECACo)" loading="lazy" class="w-full max-h-[80vh] object-cover object-[50%_25%]">
        <div class="split mt-10">
            <h2>The Extended Council Attaché Committee (ECACo)</h2>
            <div class="split-text">
                <p>
                    The Extended Council Attaché Committee comprises the Councillors who serve as Presidents and Vice-Presidents
                    to the Values-In-Action Council, Green Council and Students' National Education Council.
                    Each of these Presidents and Vice Presidents will serve in both the Students' Council and their
                    Extended Councils, acting as a bridge to promote better communication between leadership bodies.
                    In doing so, they work to build meaningful collaborations
                    that will create a holistic experience for the student body.
                </p>
            </div>
        </div>
        <div class="mt-14">
            <CouncilCommittee :committee="councillors['EcaCo']" council="EcaCo" year="53rd" />
        </div>
    </section>

    <div class="section-divider"></div>

    <section ref="pubco">
        <img src="/images/53rd/53rd_PubCo_main.jpg" alt="The Publications and Publicity Committee (PubCo)" loading="lazy" class="w-full max-h-[80vh] object-cover object-[50%_25%]">
        <div class="split mt-10">
            <h2>The Publications and Publicity Committee (PubCo)</h2>
            <div class="split-text">
                <p>
                    Through the use of HCunite and the Council Board, the Publication and Publicity Committee
                    publicises council events and initiatives,
                    aiming to increase communication and transparency between the student body and the Students' Council.
                    Moreover, our team is also dedicated to promoting a common identity for the Council and the school,
                    while aspiring to make student life more exciting!
                </p>
            </div>
        </div>
        <div class="mt-14">
            <CouncilCommittee :committee="councillors['PubCo']" council="PubCo" year="53rd" />
        </div>
    </section>

    <div class="section-divider"></div>

    <section ref="secco">
        <img src="/images/53rd/53rd_SecCo_main.jpg" alt="The Student Engagement and Culture Committee (SECCo)" loading="lazy" class="w-full max-h-[80vh] object-cover object-[50%_25%]">
        <div class="split mt-10">
            <h2>The Student Engagement and Culture Committee (SECCo)</h2>
            <div class="split-text">
                <p>
                    By forging common experiences, the Student Engagement and Culture committee aspires to be
                    the champion of our school's culture and identity, fostering a strong sense of belonging to the school,
                    and keeping the Hwa Chong spirit burning bright. The committee is also the torchbearer of our school's
                    vibrant song, dance and cheer culture, also known as SODACHE. The Student Engagement and Culture Committee
                    works to strengthen student bonds and create memories that will last a lifetime.
                </p>
            </div>
        </div>
        <div class="mt-14">
            <CouncilCommittee :committee="councillors['SECCo']" council="SECCo" year="53rd" />
        </div>
    </section>

    <div class="section-divider"></div>

    <section ref="snr">
        <img src="/images/53rd/53rd_SnR_main.jpg" alt="The Social and Relations Committee (SnR)" loading="lazy" class="w-full max-h-[80vh] object-cover object-[50%_25%]">
        <div class="split mt-10">
            <h2>The Social and Relations Committee (SnR)</h2>
            <div class="split-text">
                <p>
                    The Social and Relations Committee seeks to be the eyes and ears of the council,
                    championing grassroot efforts to connect with the student body on a deeper level.
                    Through building bonds and promoting interactions between the council and the student body,
                    the committee strives to inculcate a unified sense of belonging to the school across all domains,
                    promoting the #Fac1Hwach spirit that we all know and love!
                    In addition, the committee spearheads external communications with external Councils from other institutions,
                    laying the groundwork for prospective collaborations to further vitalise the experience of Hwa Chongians.
                </p>
            </div>
        </div>
        <div class="mt-14">
            <CouncilCommittee :committee="councillors['SnR']" council="SnR" year="53rd" />
        </div>
    </section>

    <div class="section-divider"></div>

    <section ref="welco">
        <img src="/images/53rd/53rd_WelCo_main.jpg" alt="The Welfare Committee (WelCo)" loading="lazy" class="w-full max-h-[80vh] object-cover object-[50%_25%]">
        <div class="split mt-10">
            <h2>The Welfare Committee (WelCo)</h2>
            <div class="split-text">
                <p>
                    The Welfare Committee champions the welfare of the student population with heart and dedication.
                    The committee strives to promote the well being of the student population for a conducive learning environment for
                    all HwaChongians. Through infrastructure such as the Common Room and Welfare Room,
                    the committee reaches out to the student body,
                    rendering services and hosting activities that add vibrancy to the student experience.
                    As the saying in the Welfare Committee goes, "Your Welfare Is Our Affair".
                    The 53rd Welfare Committee hopes to do their best to let you smile a little wider, laugh a little louder.
                </p>
            </div>
        </div>
        <div class="mt-14">
            <CouncilCommittee :committee="councillors['WelCo']" council="WelCo" year="53rd" />
        </div>
    </section>
    </div>
</template>