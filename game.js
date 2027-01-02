// 風聲 網頁版 v4.8
(()=>{'use strict';
const IMAGES=new Set(["卡背_功能卡.jpg","卡背_角色卡.jpg","卡背_陣營卡.jpg","情報卡_公開文件.jpg","情報卡_博弈.jpg","情報卡_增援.jpg","情報卡_截獲.jpg","情報卡_權衡.jpg","情報卡_燒毀.jpg","情報卡_真偽莫辨.jpg","情報卡_破譯.jpg","情報卡_試探.jpg","情報卡_調包.jpg","情報卡_調虎離山.jpg","情報卡_識破.jpg","情報卡_轉移.jpg","情報卡_退回.jpg","情報卡_鎖定.jpg","標題_聲.webp","標題_風.webp","特效_冰裂1.webp","特效_冰裂2.webp","特效_冰裂3.webp","特效_冰霜1.webp","特效_冰霜2.webp","特效_冰霜3.webp","特效_冰霜4.webp","特效_冰霜5.webp","特效_冰霜6.webp","特效_冰面.webp","特效_刀光.webp","特效_卷宗.webp","特效_夜街.webp","特效_彈孔1.webp","特效_彈孔2.webp","特效_彈孔3.webp","特效_手術床.webp","特效_煙.webp","特效_燃燒.webp","特效_玻璃片1.webp","特效_玻璃片2.webp","特效_玻璃片3.webp","特效_玻璃片4.webp","特效_玻璃片5.webp","特效_玻璃片6.webp","特效_盾徽.webp","特效_磚牆.webp","特效_結案章.webp","特效_背影1.webp","特效_背影2.webp","特效_臉譜1.webp","特效_臉譜2.webp","特效_臉譜3.webp","特效_臉譜4.webp","特效_軟木板.webp","特效_鐵拳.webp","特效_門.webp","特效_震裂.webp","特效_鱗甲.webp","角色_六姐.jpg","角色_刀鋒.jpg","角色_大美女.jpg","角色_小白.jpg","角色_小馬哥.jpg","角色_峨眉峰.jpg","角色_怪盜九九.jpg","角色_情報處長.jpg","角色_戴笠.jpg","角色_柒佰.jpg","角色_浮萍.jpg","角色_福爾摩斯.jpg","角色_禮服蒙面人.jpg","角色_老槍.jpg","角色_老金.jpg","角色_老鬼.jpg","角色_職業殺手.jpg","角色_致命香水.jpg","角色_蝮蛇.jpg","角色_譯電員.jpg","角色_貝雷帽.jpg","角色_鋼鐵特工K.jpg","角色_閃靈.jpg","角色_黃雀.jpg","角色_黑玫瑰.jpg"]),SOUNDS=new Set(["交牌","倒數","傳出密電","傳出文本","傳出直達","傳到下家","出牌","勝利","勝利_一同獲勝","勝利_全員殲滅","勝利_同時任務","勝利_撲咬","勝利_斬擊","勝利_最後倖存","勝利_槍響","勝利_機密任務","勝利_殲滅敵方","勝利_熄燈","勝利_碎裂","勝利_蝮蛇","回合開始","回房_照片","回房_結案","失效","截獲","技能_亮劍","技能_偷天","技能_偷龍轉鳳","技能_先機","技能_合謀","技能_嗜血","技能_城府","技能_就計","技能_彈藥無限","技能_後著","技能_愛情","技能_截上截","技能_拷問","技能_掩護","技能_換日","技能_揭露","技能_搜取","技能_收買","技能_攻守兼備","技能_敏銳","技能_救美","技能_棄卒保帥","技能_洞悉","技能_潛藏伏擊","技能_狙擊","技能_真相","技能_笑裡藏刀","技能_精明","技能_聯動","技能_聲東擊西","技能_臨危受命","技能_英雄","技能_英雄本色","技能_血染玫瑰","技能_計中計","技能_警覺","技能_速譯","技能_連擊","技能_運籌帷幄","技能_遺志","技能_釜底抽薪","技能_限定","技能_陰謀","技能_陽謀","技能_隔牆有耳","技能_預謀","技能_風度","技能_黃雀在後","抽牌","拒收","按鈕","接收_紅","接收_藍","接收_黑","換牌","換陣營","救援","棄牌","檔案打開","檔案滑入","檔案蓋章","死亡","洗牌","燒毀","特效_上膛","特效_加密","特效_吊燈","特效_噴霧","特效_對焦","特效_小鑼","特效_心跳","特效_心跳重","特效_披風","特效_拍桌","特效_振翅","特效_摺紙","特效_撕裂","特效_攤牌","特效_散牌","特效_敲帽","特效_時鐘","特效_格擋","特效_殺意","特效_水滴","特效_煙霧","特效_牌旋","特效_甩牌","特效_癒合","特效_瞄準","特效_結霜","特效_縫線","特效_腳步","特效_落子","特效_蓄力","特效_變出","特效_金屬","特效_銀鈴","特效_鎖鏡","特效_鐵拳","特效_鐵拳重","特效_開關","特效_鳥籠","特效_點燃","真偽莫辨","破譯","翻開角色","翻開身份","蓋伏角色","試探","試探_宣稱","語音_六姐_你好","語音_六姐_再見","語音_六姐_對不起","語音_六姐_生氣","語音_六姐_謝謝","語音_刀鋒_你好","語音_刀鋒_再見","語音_刀鋒_對不起","語音_刀鋒_生氣","語音_刀鋒_謝謝","語音_大美女_你好","語音_大美女_再見","語音_大美女_對不起","語音_大美女_生氣","語音_大美女_謝謝","語音_小白_你好","語音_小白_再見","語音_小白_對不起","語音_小白_生氣","語音_小白_謝謝","語音_小馬哥_你好","語音_小馬哥_再見","語音_小馬哥_對不起","語音_小馬哥_生氣","語音_小馬哥_謝謝","語音_峨眉峰_你好","語音_峨眉峰_再見","語音_峨眉峰_對不起","語音_峨眉峰_生氣","語音_峨眉峰_謝謝","語音_怪盜九九_你好","語音_怪盜九九_再見","語音_怪盜九九_對不起","語音_怪盜九九_生氣","語音_怪盜九九_謝謝","語音_情報處長_你好","語音_情報處長_再見","語音_情報處長_對不起","語音_情報處長_生氣","語音_情報處長_謝謝","語音_戴笠_你好","語音_戴笠_再見","語音_戴笠_對不起","語音_戴笠_生氣","語音_戴笠_謝謝","語音_柒佰_你好","語音_柒佰_再見","語音_柒佰_對不起","語音_柒佰_生氣","語音_柒佰_謝謝","語音_浮萍_你好","語音_浮萍_再見","語音_浮萍_對不起","語音_浮萍_生氣","語音_浮萍_謝謝","語音_神秘人_你好","語音_神秘人_再見","語音_神秘人_對不起","語音_神秘人_生氣","語音_神秘人_謝謝","語音_福爾摩斯_你好","語音_福爾摩斯_再見","語音_福爾摩斯_對不起","語音_福爾摩斯_生氣","語音_福爾摩斯_謝謝","語音_禮服蒙面人_你好","語音_禮服蒙面人_再見","語音_禮服蒙面人_對不起","語音_禮服蒙面人_生氣","語音_禮服蒙面人_謝謝","語音_老槍_你好","語音_老槍_再見","語音_老槍_對不起","語音_老槍_生氣","語音_老槍_謝謝","語音_老金_你好","語音_老金_再見","語音_老金_對不起","語音_老金_生氣","語音_老金_謝謝","語音_老鬼_你好","語音_老鬼_再見","語音_老鬼_對不起","語音_老鬼_生氣","語音_老鬼_謝謝","語音_職業殺手_你好","語音_職業殺手_再見","語音_職業殺手_對不起","語音_職業殺手_生氣","語音_職業殺手_謝謝","語音_致命香水_你好","語音_致命香水_再見","語音_致命香水_對不起","語音_致命香水_生氣","語音_致命香水_謝謝","語音_蝮蛇_你好","語音_蝮蛇_再見","語音_蝮蛇_對不起","語音_蝮蛇_生氣","語音_蝮蛇_謝謝","語音_譯電員_你好","語音_譯電員_再見","語音_譯電員_對不起","語音_譯電員_生氣","語音_譯電員_謝謝","語音_貝雷帽_你好","語音_貝雷帽_再見","語音_貝雷帽_對不起","語音_貝雷帽_生氣","語音_貝雷帽_謝謝","語音_鋼鐵特工K_你好","語音_鋼鐵特工K_再見","語音_鋼鐵特工K_對不起","語音_鋼鐵特工K_生氣","語音_鋼鐵特工K_謝謝","語音_閃靈_你好","語音_閃靈_再見","語音_閃靈_對不起","語音_閃靈_生氣","語音_閃靈_謝謝","語音_黃雀_你好","語音_黃雀_再見","語音_黃雀_對不起","語音_黃雀_生氣","語音_黃雀_謝謝","語音_黑玫瑰_你好","語音_黑玫瑰_再見","語音_黑玫瑰_對不起","語音_黑玫瑰_生氣","語音_黑玫瑰_謝謝","調虎離山","識破","輪到你","輸掉","退回","遊戲結束","重骰","鎖定","開場_氣氛","開場_鼓","開始過場","開局","離開過場","需要回應"]),DECKS={"cards.csv":"功能,顏色,傳遞方式,張數,試探猜測身份,試探猜中效果,試探沒中宣稱\r\n鎖定,紅,密電,8,,,\r\n鎖定,藍,密電,8,,,\r\n鎖定,黑,密電,2,,,\r\n調虎離山,紅,密電,5,,,\r\n調虎離山,藍,密電,5,,,\r\n調虎離山,黑,密電,4,,,\r\n截獲,紅,直達,3,,,\r\n截獲,藍,直達,2,,,\r\n截獲,黑,直達,6,,,\r\n調包,紅,文本,2,,,\r\n調包,藍,文本,3,,,\r\n調包,黑,文本,3,,,\r\n轉移,紅,直達,2,,,\r\n轉移,藍,直達,2,,,\r\n轉移,黑,直達,1,,,\r\n破譯,紅,密電,3,,,\r\n破譯,藍,密電,2,,,\r\n破譯,黑,密電,3,,,\r\n燒毀,紅,直達,2,,,\r\n燒毀,藍,直達,2,,,\r\n燒毀,黑,直達,3,,,\r\n識破,紅,直達,2,,,\r\n識破,藍,直達,3,,,\r\n識破,黑,直達,6,,,\r\n真偽莫辨,紅,文本,1,,,\r\n真偽莫辨,藍,文本,1,,,\r\n博弈,黑,直達,2,,,\r\n權衡,黑,直達,2,,,\r\n增援,紅,密電,1,,,\r\n增援,藍,密電,1,,,\r\n增援,黑,密電,2,,,\r\n公開文件,紅,文本,1,,,\r\n公開文件,藍,文本,1,,,\r\n公開文件,黑,文本,1,,,\r\n試探,紅,密電,1,潛伏,棄1,我是一個好人\r\n試探,藍,密電,1,潛伏,棄1,我是一個好人\r\n試探,黑,密電,1,潛伏,棄1,我是一個好人\r\n試探,紅,密電,1,潛伏,抽1,我是臥底\r\n試探,藍,密電,1,潛伏,抽1,我是臥底\r\n試探,黑,密電,1,潛伏,抽1,我是臥底\r\n試探,紅,密電,1,軍情,棄1,我是一個好人\r\n試探,藍,密電,1,軍情,棄1,我是一個好人\r\n試探,黑,密電,1,軍情,棄1,我是一個好人\r\n試探,紅,密電,1,軍情,抽1,我是臥底\r\n試探,藍,密電,1,軍情,抽1,我是臥底\r\n試探,黑,密電,1,軍情,抽1,我是臥底\r\n試探,紅,密電,1,醬油,棄1,我是一個好人\r\n試探,藍,密電,1,醬油,棄1,我是一個好人\r\n試探,黑,密電,1,醬油,棄1,我是一個好人\r\n試探,紅,密電,1,醬油,抽1,我是臥底\r\n試探,藍,密電,1,醬油,抽1,我是臥底\r\n試探,黑,密電,1,醬油,抽1,我是臥底\r\n","cards_混色.csv":"功能,顏色,傳遞方式,張數,試探猜測身份,試探猜中效果,試探沒中宣稱\r\n鎖定,紅,密電,6,,,\r\n鎖定,藍,密電,6,,,\r\n鎖定,紅黑,密電,3,,,\r\n鎖定,藍黑,密電,3,,,\r\n調虎離山,紅,密電,4,,,\r\n調虎離山,藍,密電,4,,,\r\n調虎離山,黑,密電,2,,,\r\n調虎離山,紅黑,密電,2,,,\r\n調虎離山,藍黑,密電,2,,,\r\n截獲,紅,直達,2,,,\r\n截獲,藍,直達,2,,,\r\n截獲,黑,直達,5,,,\r\n截獲,紅黑,直達,1,,,\r\n截獲,藍黑,直達,1,,,\r\n調包,紅,文本,2,,,\r\n調包,藍,文本,2,,,\r\n調包,黑,文本,2,,,\r\n調包,紅黑,文本,1,,,\r\n調包,藍黑,文本,1,,,\r\n轉移,紅,直達,2,,,\r\n轉移,藍,直達,2,,,\r\n轉移,黑,直達,1,,,\r\n破譯,紅,密電,2,,,\r\n破譯,藍,密電,2,,,\r\n破譯,黑,密電,2,,,\r\n破譯,紅黑,密電,1,,,\r\n破譯,藍黑,密電,1,,,\r\n燒毀,紅,直達,2,,,\r\n燒毀,藍,直達,2,,,\r\n燒毀,黑,直達,3,,,\r\n識破,紅,直達,2,,,\r\n識破,藍,直達,2,,,\r\n識破,黑,直達,5,,,\r\n識破,紅黑,直達,1,,,\r\n識破,藍黑,直達,1,,,\r\n真偽莫辨,紅,文本,1,,,\r\n真偽莫辨,藍,文本,1,,,\r\n博弈,黑,直達,2,,,\r\n權衡,黑,直達,2,,,\r\n增援,紅,密電,1,,,\r\n增援,藍,密電,1,,,\r\n增援,黑,密電,2,,,\r\n公開文件,紅,文本,1,,,\r\n公開文件,藍,文本,1,,,\r\n公開文件,黑,文本,1,,,\r\n試探,紅,密電,1,潛伏,棄1,我是一個好人\r\n試探,藍,密電,1,潛伏,棄1,我是一個好人\r\n試探,黑,密電,1,潛伏,棄1,我是一個好人\r\n試探,紅,密電,1,潛伏,抽1,我是臥底\r\n試探,藍,密電,1,潛伏,抽1,我是臥底\r\n試探,黑,密電,1,潛伏,抽1,我是臥底\r\n試探,紅,密電,1,軍情,棄1,我是一個好人\r\n試探,藍,密電,1,軍情,棄1,我是一個好人\r\n試探,黑,密電,1,軍情,棄1,我是一個好人\r\n試探,紅,密電,1,軍情,抽1,我是臥底\r\n試探,藍,密電,1,軍情,抽1,我是臥底\r\n試探,黑,密電,1,軍情,抽1,我是臥底\r\n試探,紅,密電,1,醬油,棄1,我是一個好人\r\n試探,藍,密電,1,醬油,棄1,我是一個好人\r\n試探,黑,密電,1,醬油,棄1,我是一個好人\r\n試探,紅,密電,1,醬油,抽1,我是臥底\r\n試探,藍,密電,1,醬油,抽1,我是臥底\r\n試探,黑,密電,1,醬油,抽1,我是臥底\r\n"},ASSETV={"Images/卡背_功能卡.jpg":"9f8653","Images/卡背_角色卡.jpg":"734dfd","Images/卡背_陣營卡.jpg":"319168","Images/情報卡_公開文件.jpg":"bcb441","Images/情報卡_博弈.jpg":"708789","Images/情報卡_增援.jpg":"b637f2","Images/情報卡_截獲.jpg":"1bac5d","Images/情報卡_權衡.jpg":"ec44a7","Images/情報卡_燒毀.jpg":"3ff0f3","Images/情報卡_真偽莫辨.jpg":"eb8f36","Images/情報卡_破譯.jpg":"65eaa5","Images/情報卡_試探.jpg":"87a057","Images/情報卡_調包.jpg":"dd5cce","Images/情報卡_調虎離山.jpg":"cee49f","Images/情報卡_識破.jpg":"8a3c26","Images/情報卡_轉移.jpg":"dce78d","Images/情報卡_退回.jpg":"ffa7ef","Images/情報卡_鎖定.jpg":"47987a","Images/標題_聲.webp":"111d29","Images/標題_風.webp":"a74b92","Images/特效_冰裂1.webp":"51ff8c","Images/特效_冰裂2.webp":"fa3919","Images/特效_冰裂3.webp":"545361","Images/特效_冰霜1.webp":"2ed279","Images/特效_冰霜2.webp":"5bbfd8","Images/特效_冰霜3.webp":"2e3f42","Images/特效_冰霜4.webp":"55c129","Images/特效_冰霜5.webp":"656ee4","Images/特效_冰霜6.webp":"eb4f42","Images/特效_冰面.webp":"164e81","Images/特效_刀光.webp":"6c1bd9","Images/特效_卷宗.webp":"e7c879","Images/特效_夜街.webp":"b1763c","Images/特效_彈孔1.webp":"686f33","Images/特效_彈孔2.webp":"c0f71e","Images/特效_彈孔3.webp":"7f6f44","Images/特效_手術床.webp":"a129f9","Images/特效_煙.webp":"c3a85a","Images/特效_燃燒.webp":"d17a8b","Images/特效_玻璃片1.webp":"9ff9bf","Images/特效_玻璃片2.webp":"40d4b2","Images/特效_玻璃片3.webp":"8a6ac4","Images/特效_玻璃片4.webp":"2929b5","Images/特效_玻璃片5.webp":"1896e8","Images/特效_玻璃片6.webp":"f5dd6c","Images/特效_盾徽.webp":"e1707b","Images/特效_磚牆.webp":"f81da7","Images/特效_結案章.webp":"602c23","Images/特效_背影1.webp":"50f2e7","Images/特效_背影2.webp":"683207","Images/特效_臉譜1.webp":"d163ff","Images/特效_臉譜2.webp":"9530a8","Images/特效_臉譜3.webp":"af0b75","Images/特效_臉譜4.webp":"2eabca","Images/特效_軟木板.webp":"0780f2","Images/特效_鐵拳.webp":"315090","Images/特效_門.webp":"e9435e","Images/特效_震裂.webp":"11a55e","Images/特效_鱗甲.webp":"7263fa","Images/角色_六姐.jpg":"4b944b","Images/角色_刀鋒.jpg":"1b507a","Images/角色_大美女.jpg":"60c87d","Images/角色_小白.jpg":"3c0ec0","Images/角色_小馬哥.jpg":"1567e5","Images/角色_峨眉峰.jpg":"c8bd22","Images/角色_怪盜九九.jpg":"89626f","Images/角色_情報處長.jpg":"a45b71","Images/角色_戴笠.jpg":"9ea30e","Images/角色_柒佰.jpg":"52aacd","Images/角色_浮萍.jpg":"e0f30e","Images/角色_福爾摩斯.jpg":"863734","Images/角色_禮服蒙面人.jpg":"722b39","Images/角色_老槍.jpg":"c7391e","Images/角色_老金.jpg":"7fd1d1","Images/角色_老鬼.jpg":"616b50","Images/角色_職業殺手.jpg":"173fc6","Images/角色_致命香水.jpg":"e44847","Images/角色_蝮蛇.jpg":"ce05e2","Images/角色_譯電員.jpg":"48a92c","Images/角色_貝雷帽.jpg":"4d79cb","Images/角色_鋼鐵特工K.jpg":"fc3d4c","Images/角色_閃靈.jpg":"549185","Images/角色_黃雀.jpg":"39f392","Images/角色_黑玫瑰.jpg":"681c79","Sounds/交牌.mp3":"314ab4","Sounds/倒數.mp3":"b114d9","Sounds/傳出密電.mp3":"a68344","Sounds/傳出文本.mp3":"6dacf9","Sounds/傳出直達.mp3":"09fe14","Sounds/傳到下家.mp3":"a1d4ee","Sounds/出牌.mp3":"c69512","Sounds/勝利.mp3":"d8f2d8","Sounds/勝利_一同獲勝.mp3":"9ab851","Sounds/勝利_全員殲滅.mp3":"62a11a","Sounds/勝利_同時任務.mp3":"45f4da","Sounds/勝利_撲咬.mp3":"56740d","Sounds/勝利_斬擊.mp3":"da9775","Sounds/勝利_最後倖存.mp3":"27863e","Sounds/勝利_槍響.mp3":"305232","Sounds/勝利_機密任務.mp3":"63f594","Sounds/勝利_殲滅敵方.mp3":"061459","Sounds/勝利_熄燈.mp3":"67579f","Sounds/勝利_碎裂.mp3":"67b2e3","Sounds/勝利_蝮蛇.mp3":"a5fbe1","Sounds/回合開始.mp3":"e710be","Sounds/回房_照片.mp3":"7b4c66","Sounds/回房_結案.mp3":"0425c4","Sounds/失效.mp3":"713ec1","Sounds/截獲.mp3":"d095cd","Sounds/技能_亮劍.mp3":"959cab","Sounds/技能_偷天.mp3":"55843e","Sounds/技能_偷龍轉鳳.mp3":"4f017a","Sounds/技能_先機.mp3":"45ee41","Sounds/技能_合謀.mp3":"27e06c","Sounds/技能_嗜血.mp3":"72af9d","Sounds/技能_城府.mp3":"869baa","Sounds/技能_就計.mp3":"b09e7d","Sounds/技能_彈藥無限.mp3":"036ec5","Sounds/技能_後著.mp3":"9f14bd","Sounds/技能_愛情.mp3":"139de7","Sounds/技能_截上截.mp3":"425dc2","Sounds/技能_拷問.mp3":"7a8cf6","Sounds/技能_掩護.mp3":"d6d96e","Sounds/技能_換日.mp3":"aa3eec","Sounds/技能_揭露.mp3":"71f40a","Sounds/技能_搜取.mp3":"c36def","Sounds/技能_收買.mp3":"29c15a","Sounds/技能_攻守兼備.mp3":"d42ea8","Sounds/技能_敏銳.mp3":"2261a2","Sounds/技能_救美.mp3":"1de80e","Sounds/技能_棄卒保帥.mp3":"544fd8","Sounds/技能_洞悉.mp3":"580963","Sounds/技能_潛藏伏擊.mp3":"d003b6","Sounds/技能_狙擊.mp3":"0edf14","Sounds/技能_真相.mp3":"5b8d5f","Sounds/技能_笑裡藏刀.mp3":"7eb834","Sounds/技能_精明.mp3":"00a9f0","Sounds/技能_聯動.mp3":"488dea","Sounds/技能_聲東擊西.mp3":"e3a27e","Sounds/技能_臨危受命.mp3":"661e8a","Sounds/技能_英雄.mp3":"fcfd34","Sounds/技能_英雄本色.mp3":"854167","Sounds/技能_血染玫瑰.mp3":"62e239","Sounds/技能_計中計.mp3":"9d80af","Sounds/技能_警覺.mp3":"607292","Sounds/技能_速譯.mp3":"42e338","Sounds/技能_連擊.mp3":"f36d1d","Sounds/技能_運籌帷幄.mp3":"6550f6","Sounds/技能_遺志.mp3":"cd5dd6","Sounds/技能_釜底抽薪.mp3":"cdb69f","Sounds/技能_限定.mp3":"55ed7e","Sounds/技能_陰謀.mp3":"fa5453","Sounds/技能_陽謀.mp3":"d6b680","Sounds/技能_隔牆有耳.mp3":"f30f4a","Sounds/技能_預謀.mp3":"0c50ee","Sounds/技能_風度.mp3":"2de761","Sounds/技能_黃雀在後.mp3":"b34730","Sounds/抽牌.mp3":"4b5d25","Sounds/拒收.mp3":"a712dc","Sounds/按鈕.mp3":"5d71fb","Sounds/接收_紅.mp3":"7205b7","Sounds/接收_藍.mp3":"7f8680","Sounds/接收_黑.mp3":"20dac0","Sounds/換牌.mp3":"7762b3","Sounds/換陣營.mp3":"daa6b7","Sounds/救援.mp3":"6709c0","Sounds/棄牌.mp3":"171690","Sounds/檔案打開.mp3":"69f2f6","Sounds/檔案滑入.mp3":"7ea7d8","Sounds/檔案蓋章.mp3":"2f631e","Sounds/死亡.mp3":"2cacc4","Sounds/洗牌.mp3":"71c2f8","Sounds/燒毀.mp3":"916631","Sounds/特效_上膛.mp3":"f72287","Sounds/特效_加密.mp3":"aff5b9","Sounds/特效_吊燈.mp3":"702aa1","Sounds/特效_噴霧.mp3":"29128d","Sounds/特效_對焦.mp3":"26fcc9","Sounds/特效_小鑼.mp3":"db5876","Sounds/特效_心跳.mp3":"d93140","Sounds/特效_心跳重.mp3":"a106a7","Sounds/特效_披風.mp3":"53d355","Sounds/特效_拍桌.mp3":"e37c4e","Sounds/特效_振翅.mp3":"c95114","Sounds/特效_摺紙.mp3":"a64964","Sounds/特效_撕裂.mp3":"d92947","Sounds/特效_攤牌.mp3":"feecf9","Sounds/特效_散牌.mp3":"bda837","Sounds/特效_敲帽.mp3":"250284","Sounds/特效_時鐘.mp3":"36a197","Sounds/特效_格擋.mp3":"09e604","Sounds/特效_殺意.mp3":"1e1c8d","Sounds/特效_水滴.mp3":"c20b03","Sounds/特效_煙霧.mp3":"37c700","Sounds/特效_牌旋.mp3":"2f27a3","Sounds/特效_甩牌.mp3":"89fcbc","Sounds/特效_癒合.mp3":"3116e4","Sounds/特效_瞄準.mp3":"602842","Sounds/特效_結霜.mp3":"4a7367","Sounds/特效_縫線.mp3":"66fd62","Sounds/特效_腳步.mp3":"468ff6","Sounds/特效_落子.mp3":"bf8a09","Sounds/特效_蓄力.mp3":"a9e791","Sounds/特效_變出.mp3":"f7295c","Sounds/特效_金屬.mp3":"d2c291","Sounds/特效_銀鈴.mp3":"25cc34","Sounds/特效_鎖鏡.mp3":"36e046","Sounds/特效_鐵拳.mp3":"177210","Sounds/特效_鐵拳重.mp3":"776bcd","Sounds/特效_開關.mp3":"15f0e2","Sounds/特效_鳥籠.mp3":"c51d2b","Sounds/特效_點燃.mp3":"17a60e","Sounds/真偽莫辨.mp3":"b255c3","Sounds/破譯.mp3":"fdfece","Sounds/翻開角色.mp3":"f905e7","Sounds/翻開身份.mp3":"ca3fc1","Sounds/蓋伏角色.mp3":"fa7ffb","Sounds/試探.mp3":"df5217","Sounds/試探_宣稱.mp3":"f3cc47","Sounds/語音_六姐_你好.mp3":"3a6e7b","Sounds/語音_六姐_再見.mp3":"511748","Sounds/語音_六姐_對不起.mp3":"8ba1e1","Sounds/語音_六姐_生氣.mp3":"34383c","Sounds/語音_六姐_謝謝.mp3":"357f54","Sounds/語音_刀鋒_你好.mp3":"6cb4dd","Sounds/語音_刀鋒_再見.mp3":"8b5bdc","Sounds/語音_刀鋒_對不起.mp3":"5db44f","Sounds/語音_刀鋒_生氣.mp3":"1e2426","Sounds/語音_刀鋒_謝謝.mp3":"036367","Sounds/語音_大美女_你好.mp3":"0bb8c6","Sounds/語音_大美女_再見.mp3":"0b6a9f","Sounds/語音_大美女_對不起.mp3":"4f95a8","Sounds/語音_大美女_生氣.mp3":"316dd6","Sounds/語音_大美女_謝謝.mp3":"fa3637","Sounds/語音_小白_你好.mp3":"b8d54b","Sounds/語音_小白_再見.mp3":"f24337","Sounds/語音_小白_對不起.mp3":"3b08f6","Sounds/語音_小白_生氣.mp3":"a60ce5","Sounds/語音_小白_謝謝.mp3":"2c39b7","Sounds/語音_小馬哥_你好.mp3":"d31396","Sounds/語音_小馬哥_再見.mp3":"489b41","Sounds/語音_小馬哥_對不起.mp3":"c4988a","Sounds/語音_小馬哥_生氣.mp3":"fed957","Sounds/語音_小馬哥_謝謝.mp3":"bd5815","Sounds/語音_峨眉峰_你好.mp3":"a09427","Sounds/語音_峨眉峰_再見.mp3":"922106","Sounds/語音_峨眉峰_對不起.mp3":"0bca76","Sounds/語音_峨眉峰_生氣.mp3":"b308d0","Sounds/語音_峨眉峰_謝謝.mp3":"03e88e","Sounds/語音_怪盜九九_你好.mp3":"35e108","Sounds/語音_怪盜九九_再見.mp3":"a7ee56","Sounds/語音_怪盜九九_對不起.mp3":"32d366","Sounds/語音_怪盜九九_生氣.mp3":"89e88a","Sounds/語音_怪盜九九_謝謝.mp3":"335890","Sounds/語音_情報處長_你好.mp3":"55d4d1","Sounds/語音_情報處長_再見.mp3":"84104e","Sounds/語音_情報處長_對不起.mp3":"32a7ec","Sounds/語音_情報處長_生氣.mp3":"659bef","Sounds/語音_情報處長_謝謝.mp3":"2707c0","Sounds/語音_戴笠_你好.mp3":"29aa40","Sounds/語音_戴笠_再見.mp3":"9f7379","Sounds/語音_戴笠_對不起.mp3":"d944c2","Sounds/語音_戴笠_生氣.mp3":"90d3c4","Sounds/語音_戴笠_謝謝.mp3":"c3164b","Sounds/語音_柒佰_你好.mp3":"d8bd7c","Sounds/語音_柒佰_再見.mp3":"27908f","Sounds/語音_柒佰_對不起.mp3":"191c58","Sounds/語音_柒佰_生氣.mp3":"4f9c3f","Sounds/語音_柒佰_謝謝.mp3":"74a97f","Sounds/語音_浮萍_你好.mp3":"92f568","Sounds/語音_浮萍_再見.mp3":"fa3bd5","Sounds/語音_浮萍_對不起.mp3":"43bd98","Sounds/語音_浮萍_生氣.mp3":"647e8b","Sounds/語音_浮萍_謝謝.mp3":"be04d0","Sounds/語音_神秘人_你好.mp3":"dec1cc","Sounds/語音_神秘人_再見.mp3":"1df734","Sounds/語音_神秘人_對不起.mp3":"604278","Sounds/語音_神秘人_生氣.mp3":"0e8337","Sounds/語音_神秘人_謝謝.mp3":"506f52","Sounds/語音_福爾摩斯_你好.mp3":"6d0386","Sounds/語音_福爾摩斯_再見.mp3":"a2e9b9","Sounds/語音_福爾摩斯_對不起.mp3":"04b2b5","Sounds/語音_福爾摩斯_生氣.mp3":"7f9924","Sounds/語音_福爾摩斯_謝謝.mp3":"23c650","Sounds/語音_禮服蒙面人_你好.mp3":"bd8d8f","Sounds/語音_禮服蒙面人_再見.mp3":"d6a397","Sounds/語音_禮服蒙面人_對不起.mp3":"be5f8c","Sounds/語音_禮服蒙面人_生氣.mp3":"b78fa7","Sounds/語音_禮服蒙面人_謝謝.mp3":"d2798e","Sounds/語音_老槍_你好.mp3":"729361","Sounds/語音_老槍_再見.mp3":"99e911","Sounds/語音_老槍_對不起.mp3":"265940","Sounds/語音_老槍_生氣.mp3":"720015","Sounds/語音_老槍_謝謝.mp3":"980c0d","Sounds/語音_老金_你好.mp3":"371a45","Sounds/語音_老金_再見.mp3":"497925","Sounds/語音_老金_對不起.mp3":"06cd9d","Sounds/語音_老金_生氣.mp3":"8eeece","Sounds/語音_老金_謝謝.mp3":"25abc7","Sounds/語音_老鬼_你好.mp3":"5fdc0e","Sounds/語音_老鬼_再見.mp3":"a136e5","Sounds/語音_老鬼_對不起.mp3":"3cf528","Sounds/語音_老鬼_生氣.mp3":"e04f32","Sounds/語音_老鬼_謝謝.mp3":"c33052","Sounds/語音_職業殺手_你好.mp3":"dca4ca","Sounds/語音_職業殺手_再見.mp3":"016418","Sounds/語音_職業殺手_對不起.mp3":"fd89fa","Sounds/語音_職業殺手_生氣.mp3":"2eb267","Sounds/語音_職業殺手_謝謝.mp3":"e247fa","Sounds/語音_致命香水_你好.mp3":"0305b7","Sounds/語音_致命香水_再見.mp3":"2c6ed1","Sounds/語音_致命香水_對不起.mp3":"f10bc9","Sounds/語音_致命香水_生氣.mp3":"85fa1c","Sounds/語音_致命香水_謝謝.mp3":"f0c82f","Sounds/語音_蝮蛇_你好.mp3":"f69e02","Sounds/語音_蝮蛇_再見.mp3":"13a9ef","Sounds/語音_蝮蛇_對不起.mp3":"2924df","Sounds/語音_蝮蛇_生氣.mp3":"74b029","Sounds/語音_蝮蛇_謝謝.mp3":"68d111","Sounds/語音_譯電員_你好.mp3":"9996b7","Sounds/語音_譯電員_再見.mp3":"aefd57","Sounds/語音_譯電員_對不起.mp3":"49bdfb","Sounds/語音_譯電員_生氣.mp3":"8474dd","Sounds/語音_譯電員_謝謝.mp3":"6687f3","Sounds/語音_貝雷帽_你好.mp3":"3bccff","Sounds/語音_貝雷帽_再見.mp3":"33e6df","Sounds/語音_貝雷帽_對不起.mp3":"639b98","Sounds/語音_貝雷帽_生氣.mp3":"d83766","Sounds/語音_貝雷帽_謝謝.mp3":"18ee01","Sounds/語音_鋼鐵特工K_你好.mp3":"0a5bc8","Sounds/語音_鋼鐵特工K_再見.mp3":"8b3845","Sounds/語音_鋼鐵特工K_對不起.mp3":"c4b89f","Sounds/語音_鋼鐵特工K_生氣.mp3":"381ecf","Sounds/語音_鋼鐵特工K_謝謝.mp3":"9ecc8a","Sounds/語音_閃靈_你好.mp3":"bc1978","Sounds/語音_閃靈_再見.mp3":"07961a","Sounds/語音_閃靈_對不起.mp3":"d096bf","Sounds/語音_閃靈_生氣.mp3":"f74221","Sounds/語音_閃靈_謝謝.mp3":"d21b72","Sounds/語音_黃雀_你好.mp3":"4e6fe1","Sounds/語音_黃雀_再見.mp3":"021b38","Sounds/語音_黃雀_對不起.mp3":"e8805b","Sounds/語音_黃雀_生氣.mp3":"a030b3","Sounds/語音_黃雀_謝謝.mp3":"46dd40","Sounds/語音_黑玫瑰_你好.mp3":"c613c7","Sounds/語音_黑玫瑰_再見.mp3":"86da47","Sounds/語音_黑玫瑰_對不起.mp3":"0d67d3","Sounds/語音_黑玫瑰_生氣.mp3":"d66bb6","Sounds/語音_黑玫瑰_謝謝.mp3":"49f510","Sounds/調虎離山.mp3":"382984","Sounds/識破.mp3":"6845e2","Sounds/輪到你.mp3":"5be976","Sounds/輸掉.mp3":"2e6525","Sounds/退回.mp3":"eba6d5","Sounds/遊戲結束.mp3":"fc72df","Sounds/重骰.mp3":"a3c771","Sounds/鎖定.mp3":"f154f6","Sounds/開場_氣氛.mp3":"e69773","Sounds/開場_鼓.mp3":"185744","Sounds/開始過場.mp3":"a32bf4","Sounds/開局.mp3":"ab8d8e","Sounds/離開過場.mp3":"72eb5a","Sounds/需要回應.mp3":"d044ce"};
// C# 基本類別與集合在瀏覽器中的對應。轉換後的程式（game.js 中自動產生的部分）會用到這裡的 $ 開頭函式。
const $it = x => x instanceof Map ? Array.from(x, ([Key, Value]) => ({ Key, Value })) : x;
const $arrOf = x => x instanceof Map ? $it(x) : Array.isArray(x) ? x : Array.from(x);
const $enum = o => { for (const k of Object.keys(o)) Object.defineProperty(o, '$' + o[k], { value: k }); return Object.freeze(o); };
const $en = (E, v) => v == null ? '' : E['$' + v] ?? (typeof v === 'string' ? v : String(v));
const $s = x => x == null ? '' : x === true ? 'True' : x === false ? 'False' : x instanceof Error ? (x.stack || x.message) : String(x);
const $lazy = (C, m) => { for (const k in m) Object.defineProperty(C, k, { configurable: true, enumerable: true, get() { const v = m[k](); Object.defineProperty(C, k, { value: v, writable: true, configurable: true, enumerable: true }); return v; }, set(v) { Object.defineProperty(C, k, { value: v, writable: true, configurable: true, enumerable: true }); } }); };
const $arr = (n, d) => new Array(n).fill(d), $arr2 = (a, b) => Array.from({ length: a }, () => new Array(b).fill(null));
const $init = (o, f) => { f(o); return o; }, $inita = async (o, f) => { await f(o); return o; };
const $as = (x, T) => x instanceof T ? x : null;
const $bound = new WeakMap();
const $m = (o, n) => { let m = $bound.get(o); if (!m) $bound.set(o, m = new Map()); let f = m.get(n); if (!f) m.set(n, f = (...a) => typeof o[n] === 'function' ? o[n](...a) : n === 'Contains' ? $C.has(o, a[0]) : o[n](...a)); return f; };
const $multi = l => { const f = (...a) => { let r; for (const g of l) r = g(...a); return r; }; f.$l = l; return f; };
const $comb = (a, b) => a == null ? b : b == null ? a : $multi([...(a.$l || [a]), ...(b.$l || [b])]);
const $ev = (o, n, f) => { o[n] = $comb(o[n], f); };
const $evoff = (o, n, f) => { const a = o[n]; if (a == null) return; const l = [...(a.$l || [a])], i = l.lastIndexOf(f); if (i >= 0) l.splice(i, 1); o[n] = l.length === 0 ? null : l.length === 1 ? l[0] : $multi(l); };
const $op = (n, a, b) => { if (n === 'op_Subtraction') return a instanceof DateTime ? new TimeSpan(a.ms - (b ? b.ms : 0)) : a instanceof Point ? new Vector(a.X - b.X, a.Y - b.Y) : bad(n); if (n === 'op_Addition') return new Point(a.X + b.X, a.Y + b.Y); return bad(n); };
const bad = n => { throw new Error('不支援：' + n); };
const $dg = (d, k) => { if (!d.has(k)) throw new Error('找不到索引 ' + k); return d.get(k); }, $ds = (d, k, v) => { d.set(k, v); return v; }, $dadd = (d, k, n) => { const v = $dg(d, k) + n; d.set(k, v); return v; };
const $cnt = c => c.length ?? c.size;
const $C = {
    addRange(l, x) { for (const v of [...$it(x)]) l.push(v); }, insert(l, i, x) { l.splice(i, 0, x); },
    remove(l, x) { const i = l.indexOf(x); if (i < 0) return false; l.splice(i, 1); return true; },
    removeAll(l, f) { let n = 0; for (let i = 0; i < l.length;) if (f(l[i])) { l.splice(i, 1); n++; } else i++; return n; },
    has(c, x) { return Array.isArray(c) ? c.includes(x) : c.has(x); },
    setAdd(s, x) { if (s.has(x)) return false; s.add(x); return true; },
    tryGet(d, k, o, def) { if (d.has(k)) { o.v = d.get(k); return true; } o.v = def; return false; }
};
const $cmp = (a, b) => a < b ? -1 : a > b ? 1 : 0;
const $L = {
    All: (s, f) => $arrOf(s).every(x => f(x)), Any: (s, f) => $arrOf(s).some(x => f(x)), AsEnumerable: s => $arrOf(s),
    Min: (s, f = x => x) => $arrOf(s).reduce((t, x) => Math.min(t, f(x)), Infinity),
    Average: (s, f) => { const a = $arrOf(s); return a.reduce((t, x) => t + f(x), 0) / a.length; },
    Concat: (a, b) => [...$it(a), ...$it(b)], Contains: (s, x) => $arrOf(s).includes(x),
    Count: (s, f) => f ? $arrOf(s).reduce((n, x) => n + (f(x) ? 1 : 0), 0) : $arrOf(s).length,
    DefaultIfEmpty: (s, d) => { const a = $arrOf(s); return a.length ? a : [d]; }, Distinct: s => [...new Set($it(s))],
    First: (s, f) => { const a = $arrOf(s), i = f ? a.findIndex(x => f(x)) : 0; if (i < 0 || i >= a.length) throw new Error('序列中沒有符合的項目'); return a[i]; },
    FirstOrDefault: (s, f) => { const a = $arrOf(s); return (f ? a.find(x => f(x)) : a[0]) ?? null; },
    LastOrDefault: (s, f) => { const a = $arrOf(s); for (let i = a.length - 1; i >= 0; i--) if (!f || f(a[i])) return a[i]; return null; },
    Max: (s, f) => $arrOf(s).reduce((m, x) => { const v = f ? f(x) : x; return v > m ? v : m; }, -Infinity),
    OfType: (s, T) => $arrOf(s).filter(x => x instanceof T),
    GroupBy: (s, f) => { const m = new Map(); for (const x of s) { const k = f(x); if (!m.has(k)) { const a = []; a.Key = k; m.set(k, a); } m.get(k).push(x); } return [...m.values()]; },
    OrderBy: (s, f) => $arrOf(s).map(x => ({ x, k: f(x) })).sort((a, b) => $cmp(a.k, b.k)).map(q => q.x),
    OrderByDescending: (s, f) => $arrOf(s).map(x => ({ x, k: f(x) })).sort((a, b) => $cmp(b.k, a.k)).map(q => q.x),
    Range: (a, n) => Array.from({ length: n }, (_, i) => a + i), Reverse: s => [...$it(s)].reverse(),
    Select: (s, f) => Array.from($arrOf(s), (x, i) => f(x, i)), SelectMany: (s, f) => $arrOf(s).flatMap((x, i) => [...$it(f(x, i))]),
    Skip: (s, n) => $arrOf(s).slice(n), Sum: (s, f) => $arrOf(s).reduce((t, x) => t + (f ? f(x) : x), 0), Take: (s, n) => $arrOf(s).slice(0, Math.max(0, n)),
    Cast: s => [...$it(s)], ToArray: s => [...$it(s)], ToList: s => [...$it(s)], Where: (s, f) => $arrOf(s).filter((x, i) => f(x, i))
};
class DateTime { constructor(ms) { this.ms = ms; } static get Now() { return new DateTime(Date.now()); } static get UtcNow() { return new DateTime(Date.now()); } toString() { return new Date(this.ms).toLocaleString(); } }
class TimeSpan { constructor(ms) { this.ms = ms; } get TotalSeconds() { return this.ms / 1000; } get TotalMilliseconds() { return this.ms; } static FromMilliseconds(ms) { return new TimeSpan(ms); } }
const $fmt = (x, f) => { if (typeof f !== 'string') return String(x); const m = /^0(\.(0*)(#*))?$/.exec(f); if (!m) return String(x); const min = (m[2] || '').length, max = min + (m[3] || '').length; let s = x.toFixed(max); while (max > min && s.includes('.') && s.endsWith('0') && s.split('.')[1].length > min) s = s.slice(0, -1); return s.replace(/\.$/, ''); };
const $T = {
    DateTime, Int32: { TryParse(s, o) { const ok = /^\s*[+-]?\d+\s*$/.test(s ?? ''); o.v = ok ? parseInt(s, 10) : 0; return ok; } }, String: String,
    Round(x, d = 0) { const k = 10 ** d, y = x * k, f = Math.floor(y), r = y - f; return (r < 0.5 ? f : r > 0.5 ? f + 1 : f % 2 === 0 ? f : f + 1) / k; },
    Char_IsControl: c => c < ' ' || c >= '\x7f' && c <= '\x9f', Double_ToString: (x, f) => $fmt(x, f), Int32_ToString: x => String(x),
    Double_Parse: s => parseFloat(s),
    Double_TryParse(s, a, b, o) { const ok = s != null && s.trim() !== '' && isFinite(s); o.v = ok ? Number(s) : 0; return ok; },
    Int32_TryParse(s, o) { return $T.Int32.TryParse(s, o); },
    Enum_ToObject: (t, i) => i, Enum_TryParse(s, o, E) { const ok = Object.prototype.hasOwnProperty.call(E, s); o.v = ok ? E[s] : 0; return ok; },
    IDisposable: { [Symbol.hasInstance]: x => x != null && typeof x.Dispose === 'function' }, IDisposable_Dispose: x => x.Dispose(),
    String_Contains: (s, x) => s.includes(x), String_EndsWith: (s, x) => s.endsWith(x), String_StartsWith: (s, x) => s.startsWith(x), String_IndexOf: (s, x, i) => s.indexOf(x, i), String_IsNullOrEmpty: s => s == null || s === '',
    String_Join: (sep, l) => [...$it(l)].map($s).join(sep), String_ToLower: s => s.toLowerCase(), String_Replace: (s, a, b) => s.replaceAll(a, b), String_Split: (s, c) => { const r = [''];
        for (const ch of s) if (c.includes(ch)) r.push(''); else r[r.length - 1] += ch; return r; },
    String_Substring: (s, a, n) => n === undefined ? s.substring(a) : s.substring(a, a + n),
    String_Trim: (s, c) => { if (!c || !c.length) return s.trim(); let a = 0, b = s.length; while (a < b && c.includes(s[a])) a++; while (b > a && c.includes(s[b - 1])) b--; return s.slice(a, b); },
    String_TrimStart: (s, c) => { let a = 0; while (a < s.length && c.includes(s[a])) a++; return s.slice(a); },
    clone: o => Object.assign(Object.create(Object.getPrototypeOf(o)), o), newString: (a, n) => n === undefined ? a.join('') : a.repeat(n)
};
// 各型別的 ToString / 數字轉換
const Convert = { ToInt32: x => typeof x === 'number' ? $T.Round(x) : parseInt(x, 10) };
const CultureInfo = { InvariantCulture: null }, NumberStyles = { Float: 0 };
class Exception extends Error { constructor(m) { super(m); } }
Object.defineProperty(Error.prototype, 'Message', { get() { return this.message; } });
class FormatException extends Exception { } class IOException extends Exception { } class SocketException extends Exception { } class InvalidOperationException extends Exception { }
class EventArgs { }
class StringBuilder { constructor() { this.s = ''; } Append(x) { this.s += $s(x); return this; } ToString() { return this.s; } }
class Stopwatch { constructor() { this.a = 0; this.t = null; } static StartNew() { const w = new Stopwatch(); w.Start(); return w; } Start() { if (this.t === null) this.t = performance.now(); } Stop() { if (this.t !== null) { this.a += performance.now() - this.t; this.t = null; } } get $ms() { return this.a + (this.t === null ? 0 : performance.now() - this.t); } get ElapsedMilliseconds() { return Math.floor(this.$ms); } get Elapsed() { return new TimeSpan(this.$ms); } }
const Guid = { NewGuid: () => ({ ToString: () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('') }) };
const Interlocked = { Exchange(r, x) { const o = r.v; r.v = x; return o; } };
/** 與 .NET 相同的亂數演算法：同一個種子會得到同一串結果。 */
class Random {
    constructor(seed) {
        const BIG = 2147483647, a = this.a = new Int32Array(56); seed = seed === undefined ? Math.floor(Math.random() * BIG) : seed;
        let mj = 161803398 - (seed === -2147483648 ? BIG : Math.abs(seed)), mk = 1; a[55] = mj;
        for (let i = 1; i < 55; i++) { const k = 21 * i % 55; a[k] = mk; mk = mj - mk; if (mk < 0) mk += BIG; mj = a[k]; }
        for (let k = 1; k < 5; k++) for (let i = 1; i < 56; i++) { a[i] -= a[1 + (i + 30) % 55]; if (a[i] < 0) a[i] += BIG; }
        this.p = 0; this.q = 21;
    }
    raw() { const a = this.a; if (++this.p >= 56) this.p = 1; if (++this.q >= 56) this.q = 1; let r = a[this.p] - a[this.q]; if (r === 2147483647) r--; if (r < 0) r += 2147483647; a[this.p] = r; return r; }
    NextDouble() { return this.raw() * (1 / 2147483647); }
    Next(a, b) { return a === undefined ? this.raw() : b === undefined ? Math.trunc(this.NextDouble() * a) : Math.trunc(this.NextDouble() * (b - a)) + a; }
}
// ---------- 計時與等待 ----------
// 分頁在背景時瀏覽器會把計時器放慢，房主切換分頁會拖慢所有人，所以改由 Worker 計時。
const $timer = (() => {
    let w = null, id = 0; const m = new Map();
    try { if (typeof Worker !== 'undefined' && typeof Blob !== 'undefined' && typeof document !== 'undefined') { w = new Worker(URL.createObjectURL(new Blob(['onmessage=e=>setTimeout(()=>postMessage(e.data[0]),e.data[1])'], { type: 'text/javascript' }))); w.onmessage = e => { const f = m.get(e.data); m.delete(e.data); if (f) f(); }; w.onerror = () => { w = null; for (const f of m.values()) f(); m.clear(); }; } } catch (_) { w = null; }
    return (f, ms) => { if (!w) { const t = setTimeout(f, ms); return () => clearTimeout(t); } const k = ++id; m.set(k, f); w.postMessage([k, ms]); return () => m.delete(k); };
})();
const $sleep = ms => new Promise(r => $timer(r, ms));
class Thread { constructor(f) { this.f = f; } Start() { Promise.resolve().then(() => this.f()).catch(e => $unhandled(e)); } static Sleep(ms) { return $sleep(ms); } }
let $unhandled = e => console.error(e);
class BlockingCollection {
    constructor() { this.q = []; this.w = null; this.done = false; } get IsCompleted() { return this.done && !this.q.length; }
    Add(x) { this.q.push(x); if (this.w) { const w = this.w; this.w = null; w(); } } CompleteAdding() { this.done = true; }
    async Take() { while (!this.q.length) await new Promise(r => this.w = r); return this.q.shift(); }
    async TryTake(o, ms) { if (!this.q.length && ms > 0) await new Promise(r => { const stop = $timer(() => { this.w = null; r(); }, ms); this.w = () => { stop(); r(); }; }); if (!this.q.length) { o.v = null; return false; } o.v = this.q.shift(); return true; }
}
const Task = { Delay: ms => $sleep(ms), WhenAll: l => Promise.all([...l]) };
class TaskCompletionSource { constructor() { this.Task = new Promise(r => this.r = r); } TrySetResult(x) { this.r(x); return true; } }
// ---------- 訊息轉成文字與還原 ----------
const $hydrate = (C, o) => { if (o == null) return o; const r = Object.assign(new C(), o), p = C.$props; if (p) for (const k in p) if (r[k] != null) r[k] = $hy(p[k], r[k]); return r; };
const $hy = (d, v) => d[0] === 'L' ? v.map(x => x == null ? x : $hy(d.slice(1), x)) : $hydrate($types[d.slice(1)], v);
const $types = {};

// WPF 畫面元件在瀏覽器中的對應：每個元件是一個 DOM 節點，版面交給 CSS 處理。
const $px = v => v + 'px', $D = document;
const HorizontalAlignment = { Left: 'start', Center: 'center', Right: 'end', Stretch: 'stretch' }, VerticalAlignment = { Top: 'start', Center: 'center', Bottom: 'end', Stretch: 'stretch' };
const Visibility = { Visible: 0, Hidden: 1, Collapsed: 2 }, Orientation = { Vertical: 0, Horizontal: 1 }, Dock = { Left: 0, Right: 2 }, Stretch = { None: 0, Fill: 1, Uniform: 2, UniformToFill: 3 };
const TextAlignment = { Left: 'left', Center: 'center', Right: 'right' }, TextWrapping = { NoWrap: 'pre', Wrap: 'pre-wrap' }, TextTrimming = { None: 0, CharacterEllipsis: 1 }, LineStackingStrategy = { BlockLineHeight: 1 };
const FontWeights = { Normal: '400', Bold: '700' }, Cursors = { Arrow: 'default', Hand: 'pointer', Help: 'help' }, ScrollBarVisibility = { Auto: 'auto', Hidden: 'hidden' }, PenLineCap = { Round: 'round', Triangle: 'butt', Flat: 'butt' }, PenLineJoin = { Round: 'round', Bevel: 'bevel' };
const BitmapScalingMode = { HighQuality: 1 }, RenderOptions = { SetBitmapScalingMode() { } }, PixelFormats = { Pbgra32: 1 }, BitmapCacheOption = { OnLoad: 1 }, BrushMappingMode = { Absolute: 1, RelativeToBoundingBox: 0 }, WindowStartupLocation = { CenterScreen: 1 };
const Key = { Enter: 'Enter', Escape: 'Escape', Space: ' ' };

class Point { constructor(X, Y) { this.X = X; this.Y = Y; } }
class Vector extends Point { }
class Size { constructor(Width, Height) { this.Width = Width; this.Height = Height; } }
class Rect { constructor(x, y, w, h) { if (x instanceof Size) { w = x.Width; h = x.Height; x = y = 0; } this.X = x; this.Y = y; this.Width = w; this.Height = h; } }
class Thickness { constructor(l, t, r, b) { if (t === undefined) t = r = b = l; this.l = l; this.t = t; this.r = r; this.b = b; } get Left() { return this.l; } get Top() { return this.t; } get Right() { return this.r; } get Bottom() { return this.b; } css() { return `${this.t}px ${this.r}px ${this.b}px ${this.l}px`; } }
class CornerRadius { constructor(a, b, c, d) { this.v = b === undefined ? $px(a) : `${a}px ${b}px ${c}px ${d}px`; } }
class FontFamily { constructor(s) { this.v = /DFKai/.test(s) ? '"DFKai-SB","BiauKai","Kaiti TC","Microsoft JhengHei UI","PingFang TC","Noto Sans TC","Noto Sans CJK TC",serif' : /Consolas/.test(s) ? 'Consolas,Menlo,"Courier New",monospace' : '"Microsoft JhengHei UI","Microsoft JhengHei","PingFang TC","Noto Sans TC","Noto Sans CJK TC",sans-serif'; } }
// ---------- 顏色與筆刷 ----------
class Color { constructor(A, R, G, B) { this.A = A; this.R = R; this.G = G; this.B = B; } static FromArgb(a, r, g, b) { return new Color(a & 255, r & 255, g & 255, b & 255); } static FromRgb(r, g, b) { return new Color(255, r, g, b); } css() { return this.A === 255 ? `rgb(${this.R},${this.G},${this.B})` : `rgba(${this.R},${this.G},${this.B},${+(this.A / 255).toFixed(4)})`; } }
const ColorConverter = { ConvertFromString(s) { const n = s.slice(1), a = n.length === 8 ? parseInt(n.slice(0, 2), 16) : 255, k = n.length === 8 ? 2 : 0; return new Color(a, parseInt(n.slice(k, k + 2), 16), parseInt(n.slice(k + 2, k + 4), 16), parseInt(n.slice(k + 4, k + 6), 16)); } };
const Colors = { Black: new Color(255, 0, 0, 0), Transparent: new Color(0, 255, 255, 255) };
class Brush { Freeze() { } }
class SolidColorBrush extends Brush { constructor(c) { super(); this.Color = c; } css() { return this.Color.css(); } }
const Brushes = { Black: new SolidColorBrush(Colors.Black), White: new SolidColorBrush(new Color(255, 255, 255, 255)), Transparent: new SolidColorBrush(Colors.Transparent) };
class $List extends Array { static get [Symbol.species]() { return Array; } Add(x) { this.push(x); } get Count() { return this.length; } Clear() { this.length = 0; } }
class GradientStop { constructor(c, o) { this.Color = c; this.Offset = o; } }
class GradientStopCollection extends $List { }
class PointCollection extends $List { }
class GradientBrush extends Brush { constructor() { super(); this.GradientStops = new GradientStopCollection(); this.MappingMode = 0; } stops() { return [...this.GradientStops].sort((a, b) => a.Offset - b.Offset).map(s => `${s.Color.css()} ${+(s.Offset * 100).toFixed(3)}%`).join(','); } svgStops() { return [...this.GradientStops].map(s => `<stop offset="${s.Offset}" stop-color="rgb(${s.Color.R},${s.Color.G},${s.Color.B})" stop-opacity="${s.Color.A / 255}"/>`).join(''); } }
class LinearGradientBrush extends GradientBrush {
    constructor(a, b, c, d) { super(); this.StartPoint = new Point(0, 0); this.EndPoint = new Point(1, 1); if (a instanceof GradientStopCollection) { this.GradientStops = a; this.StartPoint = b; this.EndPoint = c; } else if (a) { this.GradientStops.Add(new GradientStop(a, 0)); this.GradientStops.Add(new GradientStop(b, 1)); if (typeof c === 'number') { this.EndPoint = c === 90 ? new Point(0, 1) : new Point(1, 0); } else { this.StartPoint = c; this.EndPoint = d; } } }
    css() { const s = this.StartPoint, e = this.EndPoint, dx = e.X - s.X, dy = e.Y - s.Y;
        if (dx && dy) return `linear-gradient(to ${dy > 0 ? 'bottom' : 'top'} ${dx > 0 ? 'right' : 'left'},${this.stops()})`;
        const a = dx ? s.X : s.Y, k = dx || dy; return `linear-gradient(to ${dx ? 'right' : 'bottom'},${[...this.GradientStops].map(q => `${q.Color.css()} ${(a + q.Offset * k) * 100}%`).join(',')})`; }
    svg(id) { return `<linearGradient id="${id}" x1="${this.StartPoint.X}" y1="${this.StartPoint.Y}" x2="${this.EndPoint.X}" y2="${this.EndPoint.Y}">${this.svgStops()}</linearGradient>`; }
}
class RadialGradientBrush extends GradientBrush {
    constructor(a, b) { super(); if (a instanceof GradientStopCollection) this.GradientStops = a; else if (a) { this.GradientStops.Add(new GradientStop(a, 0)); this.GradientStops.Add(new GradientStop(b, 1)); } this.Center = new Point(0.5, 0.5); this.GradientOrigin = new Point(0.5, 0.5); this.RadiusX = this.RadiusY = 0.5; }
    css() { const p = this.MappingMode ? 1 : 100, u = this.MappingMode ? 'px' : '%'; return `radial-gradient(${this.RadiusX * p}${u} ${this.RadiusY * p}${u} at ${this.Center.X * p}${u} ${this.Center.Y * p}${u},${this.stops()})`; }
    svg(id) { return `<radialGradient id="${id}" ${this.MappingMode ? 'gradientUnits="userSpaceOnUse"' : ''} cx="${this.Center.X}" cy="${this.Center.Y}" r="${this.RadiusX}">${this.svgStops()}</radialGradient>`; }
}
// ---------- 變形：數值改變時，套用到使用它的元件（同一輪只更新一次） ----------
const $dirty = new Set(); let $queued = false;
const $flush = () => { $queued = false; for (const e of $dirty) e.$tf(); $dirty.clear(); };
const $mark = e => { $dirty.add(e); if (!$queued) { $queued = true; queueMicrotask($flush); } };
class Transform { constructor() { this.own = new Set(); } touch() { for (const o of this.own) o instanceof Transform ? o.touch() : $mark(o); } static get Identity() { return new TranslateTransform(0, 0); } }
const $tprop = (C, n) => Object.defineProperty(C.prototype, n, { get() { return this['_' + n]; }, set(v) { if (this['_' + n] === v) return; this['_' + n] = v; this.touch(); } });
class TranslateTransform extends Transform { constructor(x = 0, y = 0) { super(); this._X = x; this._Y = y; } css() { return `translate(${this._X}px,${this._Y}px)`; } } $tprop(TranslateTransform, 'X'); $tprop(TranslateTransform, 'Y');
class ScaleTransform extends Transform { constructor(x = 1, y = 1) { super(); this._ScaleX = x; this._ScaleY = y; } css() { return `scale(${this._ScaleX},${this._ScaleY})`; } } $tprop(ScaleTransform, 'ScaleX'); $tprop(ScaleTransform, 'ScaleY');
class RotateTransform extends Transform { constructor(a = 0, x = 0, y = 0) { super(); this._Angle = a; this.x = x; this.y = y; } css() { const r = `rotate(${this._Angle}deg)`; return this.x || this.y ? `translate(${this.x}px,${this.y}px) ${r} translate(${-this.x}px,${-this.y}px)` : r; } } $tprop(RotateTransform, 'Angle');
class SkewTransform extends Transform { constructor(a = 0, b = 0) { super(); this._AngleX = a; this._AngleY = b; } css() { return `skew(${this._AngleX}deg,${this._AngleY}deg)`; } } $tprop(SkewTransform, 'AngleX'); $tprop(SkewTransform, 'AngleY');
class TransformGroup extends Transform { constructor() { super(); const g = this, l = this.Children = new $List(); l.Add = function (t) { this.push(t); t.own.add(g); g.touch(); }; } css() { return [...this.Children].reverse().map(t => t.css()).join(' '); } }
// ---------- 幾何圖形 ----------
class Geometry { static Parse(s) { const g = new Geometry(); g.d = s; return g; } Freeze() { } path() { return this.d; } css() { return `path("${this.path()}")`; } }
class RectangleGeometry extends Geometry { constructor(r, rx = 0, ry = 0) { super(); this.r = r; this.rx = rx; this.ry = ry; } get Transform() { return this._t; } set Transform(t) { this._t = t; }
    path() { const r = this.r, a = this.rx, b = this.ry, x = r.X + (this._t ? this._t.X : 0), y = r.Y + (this._t ? this._t.Y : 0), w = r.Width, h = r.Height; return a ? `M${x + a},${y}H${x + w - a}A${a},${b} 0 0 1 ${x + w},${y + b}V${y + h - b}A${a},${b} 0 0 1 ${x + w - a},${y + h}H${x + a}A${a},${b} 0 0 1 ${x},${y + h - b}V${y + b}A${a},${b} 0 0 1 ${x + a},${y}Z` : `M${x},${y}H${x + w}V${y + h}H${x}Z`; } }
class EllipseGeometry extends Geometry { constructor(c, rx, ry) { super(); this.c = c; this.rx = rx; this.ry = ry; } path() { const { c, rx, ry } = this; return `M${c.X - rx},${c.Y}A${rx},${ry} 0 1 1 ${c.X + rx},${c.Y}A${rx},${ry} 0 1 1 ${c.X - rx},${c.Y}Z`; } }
class StreamGeometry extends Geometry { Open() { const g = this; g.d = ''; return { BeginFigure(p, fill, closed) { g.d += `M${p.X},${p.Y}`; g.z = closed; }, LineTo(p) { g.d += `L${p.X},${p.Y}`; }, Dispose() { } }; } path() { return this.d + (this.z ? 'Z' : ''); } }
// ---------- 元件 ----------
const $ease = (o, n, f) => Object.defineProperty(o.prototype, n, { configurable: true, get() { return this['_' + n]; }, set(v) { this['_' + n] = v; f.call(this, v); } });
const $measure = $D.createElement('div'); $measure.style.cssText = 'position:absolute;left:0;top:0;height:0;overflow:visible;visibility:hidden;display:flex;align-items:flex-start;pointer-events:none;contain:layout'; $D.body.appendChild($measure);
class UIElementCollection extends $List {
    constructor(o) { super(); this.o = o; }
    Add(x) { this.Insert(this.length, x); } Insert(i, x) { if (x._Parent) { x._Parent.$drop(x); } this.splice(i, 0, x); x._Parent = this.o; this.o.$put(x, i); }
    Remove(x) { const i = this.indexOf(x); if (i >= 0) this.RemoveAt(i); } RemoveAt(i) { const x = this[i]; this.splice(i, 1); x._Parent = null; x.el.remove(); this.o.$changed(); } Clear() { for (const x of this) { x._Parent = null; x.el.remove(); } this.length = 0; this.o.$changed(); }
}
class UIElement {
    constructor(tag = 'div') { const e = this.el = $D.createElement(tag); e.className = 'w'; e.$w = this; this._Opacity = 1; this._Visibility = 0; this._IsEnabled = true; this._Width = this._Height = NaN; this._IsHitTestVisible = true; }
    get Parent() { return this._Parent ?? null; }
    $drop(x) { } $changed() { }
    $tf() { const t = this._RenderTransform; this.el.style.transform = t ? t.css() : ''; if (this._Clip && this._Clip._t) this.el.style.clipPath = this._Clip.css(); }
    Measure(s) { const e = this.el; if (e.isConnected) { this.DesiredSize = this.$size(); return; } $measure.style.width = $px(Math.min(s.Width, 6000)); const pos = e.style.position, w = e.style.width; e.style.position = 'relative'; if (w === 'max-content') e.style.width = ''; $measure.appendChild(e); this.DesiredSize = this.$size(); e.remove(); e.style.position = pos; e.style.width = w; }
    $size() { const e = this.el, m = this._Margin; let w, h; if (this.$natural) ({ w, h } = this.$natural()); else if (!e.style.transform && $measure.contains(e)) { const r = e.getBoundingClientRect(); w = r.width; h = r.height; } else { w = e.offsetWidth * (this._zoom || 1); h = e.offsetHeight * (this._zoom || 1); } return new Size(w + (m ? m.l + m.r : 0), h + (m ? m.t + m.b : 0)); }
    Arrange() { } UpdateLayout() { } get ActualWidth() { return this.el.offsetWidth; } get ActualHeight() { return this.el.offsetHeight; }
    get DesiredSize() { return this._ds ?? new Size(0, 0); } set DesiredSize(v) { this._ds = v; }
    TranslatePoint(p, to) { const a = this.el.getBoundingClientRect(), b = to.el.getBoundingClientRect(), k = $scale; return new Point((a.left - b.left) / k + p.X, (a.top - b.top) / k + p.Y); }
    Focus() { if (!this.el.hasAttribute('tabindex') && !(this.el instanceof HTMLInputElement)) this.el.tabIndex = -1; this.el.focus({ preventScroll: true }); return true; }
    $hit() { const e = this.el; e.classList.toggle('nh', !this._IsHitTestVisible || !this._IsEnabled); }
    get Dispatcher() { return Dispatcher; }
    $place() { const p = this._Parent; if (p) p.$layout(this); }
}
const Dispatcher = { BeginInvoke(f) { queueMicrotask(() => { try { const r = f(); if (r && r.catch) r.catch($unhandled); } catch (e) { $unhandled(e); } }); } };
$ease(UIElement, 'Opacity', function (v) { this.el.style.opacity = v === 1 ? '' : Math.max(0, v); });
$ease(UIElement, 'Visibility', function (v) { this.el.style.visibility = v === 1 ? 'hidden' : ''; this.el.classList.toggle('gone', v === 2); });
$ease(UIElement, 'Width', function (v) { this.$place(); this.el.style.width = isNaN(v) ? (this._Parent instanceof Canvas ? 'max-content' : '') : $px(v); });
$ease(UIElement, 'Height', function (v) { this.el.style.height = isNaN(v) ? '' : $px(v); this.$place(); });
for (const [n, c] of [['MaxWidth', 'maxWidth'], ['MaxHeight', 'maxHeight'], ['MinWidth', 'minWidth'], ['MinHeight', 'minHeight']]) $ease(UIElement, n, function (v) { this.el.style[c] = $px(v); });
$ease(UIElement, 'Margin', function (v) { this.el.style.margin = v.css(); });
$ease(UIElement, 'HorizontalAlignment', function () { this.$place(); }); $ease(UIElement, 'VerticalAlignment', function () { this.$place(); });
$ease(UIElement, 'Cursor', function (v) { this.el.style.cursor = v; }); $ease(UIElement, 'ToolTip', function (v) { this.el.title = v ?? ''; });
$ease(UIElement, 'IsHitTestVisible', function () { this.$hit(); }); $ease(UIElement, 'IsEnabled', function () { this.$hit(); });
$ease(UIElement, 'ClipToBounds', function (v) { this.el.style.overflow = v ? 'hidden' : ''; });
$ease(UIElement, 'Clip', function (v) { if (v && v._t) v._t.own.add(this); this.el.style.clipPath = v ? v.css() : ''; });
$ease(UIElement, 'RenderTransformOrigin', function (v) { this.el.style.transformOrigin = `${v.X * 100}% ${v.Y * 100}%`; });
$ease(UIElement, 'OpacityMask', function (v) { this.el.style.maskImage = this.el.style.webkitMaskImage = v ? v.css() : ''; });
$ease(UIElement, 'LayoutTransform', function (v) { this._zoom = v ? v._ScaleX : 1; this.el.style.zoom = this._zoom; this.$place(); });
Object.defineProperty(UIElement.prototype, 'RenderTransform', { get() { return this._RenderTransform ?? null; }, set(v) { const o = this._RenderTransform; if (o) o.own.delete(this); this._RenderTransform = v; if (v) v.own.add(this); this.$tf(); } });
// 滑鼠與鍵盤事件。WPF 的 Handled 等於停止往外傳。
const $evt = (n, dom, cap, filter) => Object.defineProperty(UIElement.prototype, n, { get() { return this['_' + n] ?? null; }, set(f) { const first = this['_' + n] === undefined; this['_' + n] = f; if (first) this.el.addEventListener(dom, e => { const h = this['_' + n]; if (!h || filter && !filter(e) || dom === 'keydown' && (e.isComposing || e.keyCode === 229)) return; const a = { Handled: false, Key: e.key, e }; h(this, a); if (a.Handled) { e.stopPropagation(); if (dom === 'keydown') e.preventDefault(); } }, cap); } });
const $left = e => e.button === 0;
$evt('MouseLeftButtonUp', 'mouseup', false, $left); $evt('PreviewMouseLeftButtonUp', 'mouseup', true, $left); $evt('MouseEnter', 'mouseenter', false); $evt('MouseLeave', 'mouseleave', false); $evt('KeyDown', 'keydown', false); $evt('PreviewKeyDown', 'keydown', true);
Object.defineProperty(UIElement.prototype, 'Loaded', { get() { return null; }, set(f) { const t = () => this.el.isConnected ? f(this, {}) : setTimeout(t, 20); setTimeout(t, 0); } });

class FrameworkElement extends UIElement { }
const $bgHit = function (v) { this.el.style.background = v ? v.css() : ''; this.el.classList.toggle('np', !v); };
class Panel extends FrameworkElement { constructor() { super(); this.Children = new UIElementCollection(this); this.el.classList.add('np'); } $put(x, i) { this.el.insertBefore(x.el, this.Children[i + 1] ? this.Children[i + 1].el : null); this.$layout(x); this.$changed(); } $layout() { } $drop(x) { this.Children.Remove(x); } }
$ease(Panel, 'Background', $bgHit);
class Canvas extends Panel {
    constructor() { super(); this.el.classList.add('cv'); }
    $layout(x) { const s = x.el.style; s.position = 'absolute'; const z = x._zoom || 1; s.left = $px((x._cl ?? 0) / z); if (x._cb !== undefined) { s.bottom = $px(x._cb / z); s.top = ''; } else s.top = $px((x._ct ?? 0) / z); if (isNaN(x._Width)) s.width = 'max-content'; }
    static SetLeft(x, v) { x._cl = v; x.el.style.left = $px(v / (x._zoom || 1)); } static SetTop(x, v) { x._ct = v; x.el.style.top = $px(v / (x._zoom || 1)); } static SetBottom(x, v) { x._cb = v; x.el.style.bottom = $px(v); x.el.style.top = ''; }
    static GetLeft(x) { return x._cl ?? 0; } static GetTop(x) { return x._ct ?? 0; }
}
const $free = x => { const s = x.el.style; if (s.position === 'absolute') { s.position = ''; s.left = s.top = ''; } if (s.width === 'max-content') s.width = ''; };
const $al = (a, size) => (a === undefined || a === 'stretch') ? (isNaN(size) ? 'stretch' : 'center') : a;
const $cell = x => { $free(x); const s = x.el.style; s.gridArea = '1/1'; s.justifySelf = $al(x._HorizontalAlignment, x._Width); s.alignSelf = $al(x._VerticalAlignment, x._Height); };
class Grid extends Panel { constructor() { super(); this.el.classList.add('gr'); } $layout(x) { $cell(x); } }
class StackPanel extends Panel {
    constructor() { super(); this.el.classList.add('sp'); this._Orientation = 0; }
    $layout(x) { $free(x); const h = this._Orientation === 1, a = h ? $al(x._VerticalAlignment, x._Height) : $al(x._HorizontalAlignment, x._Width); x.el.style.alignSelf = a === 'start' ? 'flex-start' : a === 'end' ? 'flex-end' : a; }
}
$ease(StackPanel, 'Orientation', function (v) { this.el.classList.toggle('sh', v === 1); for (const x of this.Children) this.$layout(x); });
class WrapPanel extends Panel { constructor() { super(); this.el.classList.add('wp'); } $layout(x) { $free(x); } }
class DockPanel extends Panel {
    constructor() { super(); this.el.classList.add('dp'); this._LastChildFill = true; this.gap = $D.createElement('div'); this.gap.style.cssText = 'flex:1 1 0;order:500'; this.el.appendChild(this.gap); }
    static SetDock(x, d) { x._dock = d; if (x._Parent) x._Parent.$changed(); }
    $put(x, i) { this.el.appendChild(x.el); $free(x); this.$changed(); } $layout() { this.$changed(); }
    $changed() { const n = this.Children.length, fill = this._LastChildFill; this.gap.style.display = fill ? 'none' : ''; this.Children.forEach((x, i) => { const s = x.el.style, last = fill && i === n - 1, a = $al(x._VerticalAlignment, x._Height); s.order = last ? 500 : x._dock === 2 ? 1000 - i : i; s.flex = last ? '1 1 0' : 'none'; s.alignSelf = a === 'start' ? 'flex-start' : a === 'end' ? 'flex-end' : a; }); }
}
$ease(DockPanel, 'LastChildFill', function () { this.$changed(); });
const $child = (C, n) => Object.defineProperty(C.prototype, n, { get() { return this._child ?? null; }, set(x) { if (this._child) { this._child._Parent = null; this._child.el.remove(); } this._child = x; if (x) { if (x._Parent) x._Parent.$drop(x); x._Parent = this; this.el.appendChild(x.el); this.$layout(x); } } });
class Decorator extends FrameworkElement { $drop(x) { if (this._child === x) { x._Parent = null; x.el.remove(); this._child = null; } } $layout(x) { $cell(x); } }
class Border extends Decorator { constructor() { super(); this.el.classList.add('gr', 'np', 'bd'); } }
$child(Border, 'Child'); $ease(Border, 'Background', $bgHit); $ease(Border, 'BorderBrush', function (v) { this.el.style.borderColor = v ? v.css() : 'transparent'; }); $ease(Border, 'BorderThickness', function (v) { this.el.style.borderWidth = v.css(); }); $ease(Border, 'CornerRadius', function (v) { this.el.style.borderRadius = v.v; }); $ease(Border, 'Padding', function (v) { this.el.style.padding = v.css(); });
class Viewbox extends Decorator {
    constructor() { super(); this._Stretch = 2; this.el.classList.add('np'); }
    $layout(x) { $free(x); if (isNaN(this._Width)) return; const s = x.el.style, w = x._Width, h = x._Height; let kx = this._Width / w, ky = this._Height / h; if (this._Stretch === 2) kx = ky = Math.min(kx, ky); s.position = 'absolute'; s.left = $px((this._Width - w * kx) / 2); s.top = $px((this._Height - h * ky) / 2); this.el.style.setProperty('--k', ''); if (!this.in) { this.in = $D.createElement('div'); this.in.className = 'vb'; this.el.appendChild(this.in); } this.in.style.transform = `scale(${kx},${ky})`; this.in.style.left = s.left; this.in.style.top = s.top; s.left = s.top = '0'; this.in.appendChild(x.el); }
}
$child(Viewbox, 'Child'); $ease(Viewbox, 'Stretch', function () { if (this._child) this.$layout(this._child); });
for (const n of ['Width', 'Height']) { const d = Object.getOwnPropertyDescriptor(UIElement.prototype, n); Object.defineProperty(Viewbox.prototype, n, { get: d.get, set(v) { d.set.call(this, v); if (this._child && !isNaN(this._Width) && !isNaN(this._Height)) this.$layout(this._child); } }); }
class TextBlock extends FrameworkElement { constructor() { super(); this.el.classList.add('tx'); this._Text = ''; } }
const $font = C => { $ease(C, 'FontFamily', function (v) { this.el.style.fontFamily = v.v; }); $ease(C, 'FontSize', function (v) { this.el.style.fontSize = $px(v); }); $ease(C, 'FontWeight', function (v) { this.el.style.fontWeight = v; }); $ease(C, 'Foreground', function (v) { this.el.style.color = v ? v.css() : ''; }); };
$font(TextBlock); $ease(TextBlock, 'Text', function (v) { this._Text = v ?? ''; this.el.textContent = this._Text; }); $ease(TextBlock, 'TextAlignment', function (v) { this.el.style.textAlign = v; }); $ease(TextBlock, 'TextWrapping', function (v) { this.el.style.whiteSpace = v; }); $ease(TextBlock, 'LineHeight', function (v) { this.el.style.lineHeight = $px(v); }); $ease(TextBlock, 'TextTrimming', function (v) { if (v) { this.el.style.overflow = 'hidden'; this.el.style.textOverflow = 'ellipsis'; } });
const TextDecorations = { Strikethrough: 'line-through', Underline: 'underline' };
class Run { constructor(t) { this.Text = t ?? ''; } }
Object.defineProperty(TextBlock.prototype, 'Inlines', { get() { const me = this; return { Clear() { me._Text = ''; me.el.textContent = ''; }, Add(r) { const s = document.createElement('span'); s.textContent = r.Text; if (r.TextDecorations) s.style.textDecoration = r.TextDecorations; if (r.FontWeight) s.style.fontWeight = r.FontWeight; if (r.Foreground) s.style.color = r.Foreground.css(); if (r.Background) { s.style.background = r.Background.css(); s.style.borderRadius = '3px'; } me._Text += r.Text; me.el.appendChild(s); } }; } });
class Control extends FrameworkElement { }
$font(Control); $ease(Control, 'Background', function (v) { this.el.style.background = v ? v.css() : ''; }); $ease(Control, 'BorderBrush', function (v) { this.el.style.borderColor = v.css(); }); $ease(Control, 'BorderThickness', function (v) { this.el.style.borderWidth = v.css(); }); $ease(Control, 'Padding', function (v) { this.el.style.padding = v.css(); });
class TextBox extends Control {
    constructor() { super('input'); this.el.classList.add('tb'); this.el.spellcheck = false; this.el.addEventListener('input', () => { if (this.TextChanged) this.TextChanged(this, {}); }); this.TextChanged = null; }
    get Text() { return this.el.value; } set Text(v) { this.el.value = v ?? ''; } set MaxLength(v) { this.el.maxLength = v; } set CaretBrush(v) { this.el.style.caretColor = v.css(); } set IsReadOnly(v) { this.el.readOnly = v; } SelectAll() { this.el.select(); } get IsKeyboardFocused() { return $D.activeElement === this.el || !!$D.getElementById('say'); }
}
class CheckBox extends Control {
    constructor() { super(); this.el.classList.add('cb'); this.box = $D.createElement('span'); this.el.appendChild(this.box); this._IsChecked = false; this.Click = null; this.el.setAttribute('role', 'checkbox'); this.el.addEventListener('click', e => { e.stopPropagation(); this.IsChecked = !this._IsChecked; if (this.Click) this.Click(this, {}); }); }
    get Content() { return this._c; } set Content(x) { this._c = x; x._Parent = this; this.el.appendChild(x.el); } $layout() { }
}
$ease(CheckBox, 'IsChecked', function (v) { this.box.textContent = v ? '✓' : ''; this.el.setAttribute('aria-checked', !!v); });
class Slider extends Control {
    constructor() { super('input'); this.el.type = 'range'; this.el.step = 'any'; this.el.classList.add('sl'); this.ValueChanged = null; this.el.addEventListener('input', () => { if (this.ValueChanged) this.ValueChanged(this, {}); }); }
    set Minimum(v) { this.el.min = v; } set Maximum(v) { this.el.max = v; } get Value() { return Number(this.el.value); } set Value(v) { this.el.value = v; } set IsMoveToPointEnabled(v) { } set Focusable(v) { }
}
class ScrollViewer extends Control { constructor() { super(); this.el.classList.add('sv'); } get Content() { return this._c; } set Content(x) { this._c = x; x._Parent = this; this.el.appendChild(x.el); } $layout() { } set VerticalScrollBarVisibility(v) { this.el.classList.toggle('ns', v === 'hidden'); } ScrollToEnd() { this.el.scrollTop = 1e7; requestAnimationFrame(() => this.el.scrollTop = 1e7); } }
// ---------- 圖片：卡面只畫一次，之後複製同一份節點 ----------
class ImageSource { Freeze() { } }
class Uri { constructor(s) { this.s = s; } }
class BitmapImage extends ImageSource { BeginInit() { } EndInit() { } get url() { return $asset(this.UriSource.s); } }
class RenderTargetBitmap extends ImageSource { constructor(w, h, dx, dy) { super(); this.w = w / (dx / 96); this.h = h / (dy / 96); } Render(e) { this.node = e.el; } }
class Image extends FrameworkElement { constructor() { super(); this.el.classList.add('im'); this._Stretch = 2; } $show() { const s = this._Source; if (!s || !this._Width) return; if (s instanceof BitmapImage) { this.el.style.borderRadius = this._Stretch === 1 ? '0' : ''; this.el.style.background = `url("${s.url}") center/${this._Stretch === 3 ? 'cover' : '100% 100%'} no-repeat`; return; } if (isNaN(this._Height)) return; if (!this.n) { this.n = s.node.cloneNode(true); this.n.classList.add('bk'); this.el.replaceChildren(this.n); } this.n.style.transform = `scale(${this._Width / s.w},${this._Height / s.h})`; } }
$ease(Image, 'Source', function () { this.n = null; this.$show(); }); $ease(Image, 'Stretch', function () { this.$show(); });
for (const n of ['Width', 'Height']) { const d = Object.getOwnPropertyDescriptor(UIElement.prototype, n); Object.defineProperty(Image.prototype, n, { get: d.get, set(v) { d.set.call(this, v); this.$show(); } }); }
// ---------- 圖形 ----------
class Shape extends FrameworkElement { }
class $BoxShape extends Shape { $paint() { const s = this.el.style; s.background = this._Fill ? this._Fill.css() : ''; if (this._Stroke) s.border = `${this._StrokeThickness ?? 1}px ${this.StrokeDashArray && this.StrokeDashArray.length ? 'dashed' : 'solid'} ${this._Stroke.css()}`; } }
for (const n of ['Fill', 'Stroke', 'StrokeThickness']) $ease($BoxShape, n, function () { this.$paint(); });
class Ellipse extends $BoxShape { constructor() { super(); this.el.style.borderRadius = '50%'; } }
class Rectangle extends $BoxShape { } $ease(Rectangle, 'RadiusX', function (v) { this.el.style.borderRadius = $px(v); }); Object.defineProperty(Rectangle.prototype, 'RadiusY', { set() { } });
class DoubleCollection extends $List { }
let $gid = 0; const NS = 'http://www.w3.org/2000/svg';
class $Svg extends Shape {
    constructor(tag) { super(); const old = this.el, v = this.el = $D.createElementNS(NS, 'svg'); v.setAttribute('class', 'w vg'); v.setAttribute('width', 1); v.setAttribute('height', 1); v.$w = this; this.g = $D.createElementNS(NS, tag); v.appendChild(this.g); this.g.setAttribute('fill', 'none'); }
    $paintAs(attr, b) { if (!b) { this.g.setAttribute(attr, 'none'); return; } if (b instanceof SolidColorBrush) { this.g.setAttribute(attr, b.css()); return; } const id = 'g' + (++$gid), d = $D.createElementNS(NS, 'defs'); d.innerHTML = b.svg(id); this.el.insertBefore(d, this.g); this.g.setAttribute(attr, `url(#${id})`); }
    $extent(pts) { let w = 1, h = 1; for (const p of pts) { w = Math.max(w, p.X); h = Math.max(h, p.Y); } this.nw = w; this.nh = h; this.el.setAttribute('width', w); this.el.setAttribute('height', h); this.el.style.width = $px(w); this.el.style.height = $px(h); }
    $natural() { return { w: this.nw ?? 1, h: this.nh ?? 1 }; }
}
$ease($Svg, 'Fill', function (b) { this.$paintAs('fill', b); }); $ease($Svg, 'Stroke', function (b) { this.$paintAs('stroke', b); });
for (const [n, a] of [['StrokeThickness', 'stroke-width'], ['StrokeStartLineCap', 'stroke-linecap'], ['StrokeEndLineCap', 0], ['StrokeLineJoin', 'stroke-linejoin']]) $ease($Svg, n, function (v) { if (a) this.g.setAttribute(a, v); });
$ease($Svg, 'OpacityMask', function (b) { const id = 'g' + (++$gid), d = $D.createElementNS(NS, 'defs'); d.innerHTML = b.svg(id + 'f').replace(/rgb\([^)]*\)/g, '#fff') + `<mask id="${id}" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#${id}f)"/></mask>`; this.el.insertBefore(d, this.g); this.g.setAttribute('mask', `url(#${id})`); });
class Line extends $Svg { constructor() { super('line'); } } for (const n of ['X1', 'Y1', 'X2', 'Y2']) $ease(Line, n, function (v) { this.g.setAttribute(n.toLowerCase(), v); });
class Path extends $Svg { constructor() { super('path'); } } $ease(Path, 'Data', function (v) { this.g.setAttribute('d', v.path()); });
class Polygon extends $Svg { constructor() { super('polygon'); } } class Polyline extends $Svg { constructor() { super('polyline'); } }
for (const C of [Polygon, Polyline]) $ease(C, 'Points', function (v) { this.g.setAttribute('points', [...v].map(p => p.X + ',' + p.Y).join(' ')); this.$extent(v); });
// ---------- 視窗與程式 ----------
let $scale = 1;
class Window extends Control {
    constructor() { super(); this.el.classList.add('win'); } set Title(v) { $D.title = v; }
    get Content() { return this._c; } set Content(x) { this._c = x; const page = x._child; this.el.replaceChildren(); this.stage = $D.createElement('div'); this.stage.className = 'stage'; this.el.appendChild(this.stage); this.stage.appendChild(page.el); page.el.style.position = 'absolute'; page.el.style.left = page.el.style.top = '0'; const fit = () => { const w = innerWidth, h = innerHeight, ed = $D.activeElement; if (!(ed && ed.tagName === 'INPUT' && ed.type !== 'range')) this.Refit(w, h); const W = View.W; page.Width = W; this.stage.style.width = W + 'px'; $scale = Math.min(w / W, h / 860); this.stage.style.transform = `translate(${(w - W * $scale) / 2}px,${(h - 860 * $scale) / 2}px) scale(${$scale})`; }; this.$fit = fit; queueMicrotask(fit); addEventListener('resize', fit); addEventListener('focusout', () => setTimeout(fit, 300)); }
    set PreviewKeyDown(f) { this._k = f; if (!this.$k) { this.$k = true; addEventListener('keydown', e => { if (!this._k) return; const a = { Handled: false, Key: e.key }; this._k(this, a); if (a.Handled) { e.preventDefault(); e.stopPropagation(); } }, true); } } get PreviewKeyDown() { return this._k ?? null; }
    OnClosed() { } $layout() { }
}
for (const n of ['Width', 'Height', 'MinWidth', 'MinHeight', 'SizeChanged']) Object.defineProperty(Window.prototype, n, { set() { }, get() { return null; } });
class Application { Run(w) { $D.getElementById('app').appendChild(w.el); } set DispatcherUnhandledException(f) { this.f = f; $unhandled = e => { console.error(e); const a = { Exception: e }; f(this, a); }; addEventListener('error', e => $unhandled(e.error || new Error(e.message))); addEventListener('unhandledrejection', e => $unhandled(e.reason)); } get DispatcherUnhandledException() { return null; } }
const MessageBoxButton = { OK: 0, YesNo: 1 }, MessageBoxImage = { Warning: 1 }, MessageBoxResult = { Yes: 'Yes', No: 'No' }, MessageBox = { Show(t, c, b) { if (b === 1) return confirm(t) ? 'Yes' : 'No'; $toast(t); return 'OK'; } };
/** 遊戲內的確認視窗：按「離開」回傳 true。不用瀏覽器內建的 confirm，因為它可能被瀏覽器關掉。 */
const $ask = (text, yes) => new Promise(done => {
    const old = $D.getElementById('ask'); if (old) return done(false);
    const d = $D.createElement('div'), b = $D.createElement('div'), q = $D.createElement('p'), y = $D.createElement('button'), n = $D.createElement('button'); d.id = 'ask'; q.textContent = text; y.textContent = yes; y.className = 'yes'; n.textContent = '取消';
    const end = r => { removeEventListener('keydown', key, true); d.remove(); done(r); }, key = e => { e.stopImmediatePropagation(); if (e.key === 'Escape') { e.preventDefault(); end(false); } };
    y.onclick = () => end(true); n.onclick = () => end(false); d.onclick = e => { if (e.target === d) end(false); }; addEventListener('keydown', key, true); b.append(q, y, n); d.append(b); $D.body.append(d); n.focus();
});
/** 輸入視窗：固定在畫面上方，手機鍵盤彈出時也看得到。done 收到文字，取消時收到 null。 */
const $entry = (title, value, max, yes, done) => {
    const old = $D.getElementById('say'); if (old) old.remove(); const d = $D.createElement('form'), q = $D.createElement('p'), i = $D.createElement('input'), y = $D.createElement('button'), n = $D.createElement('button'); d.id = 'say';
    q.textContent = title; i.value = value; i.maxLength = max; i.enterKeyHint = 'send'; i.autocomplete = 'off'; y.textContent = yes; y.className = 'yes'; n.textContent = '取消'; n.type = 'button'; const end = r => { d.remove(); done(r); };
    d.onsubmit = e => { e.preventDefault(); if (i.value.trim()) end(i.value.trim()); else i.focus(); }; n.onclick = () => end(null); d.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape') end(null); };
    d.append(q, i, y, n); $D.body.append(d); i.focus(); i.select();
};
const $touch = () => matchMedia('(pointer:coarse)').matches;
const $toast = t => { let d = $D.getElementById('toast'); if (!d) { d = $D.createElement('div'); d.id = 'toast'; d.onclick = () => d.remove(); $D.body.appendChild(d); } d.textContent = t; clearTimeout(d.t); d.t = setTimeout(() => d.remove(), 9000); };
const AppDomain = { CurrentDomain: { BaseDirectory: '', UnhandledException: null } };
class DispatcherTimer { constructor() { this.Tick = null; } Start() { this.h = setInterval(() => this.Tick && this.Tick(this, {}), this.Interval.ms); } Stop() { clearInterval(this.h); } }
/** 每個畫面更新時呼叫一次。分頁在背景時瀏覽器不更新畫面，改用計時器推進，牌局才不會卡住別人。 */
const CompositionTarget = { _f: null, get Rendering() { return this._f; }, set Rendering(f) { this._f = f; if (f && !this.on) { this.on = true; this.next(); } }, next() { let done = false; const go = () => { if (done) return; done = true; if (!this._f) { this.on = false; return; } try { this._f(null, null); } catch (e) { $unhandled(e); } this.next(); }; if ($D.hidden) $timer(go, 50); else { requestAnimationFrame(go); $timer(go, 400); } } };
// ---------- 檔案：設定與戰績存在瀏覽器；圖片由網站提供 ----------
const IOPath = { Combine: (...a) => a.flat().filter(x => x !== '').join('/'), GetFileName: p => p.split('/').pop(), GetFullPath: p => p };
const SpecialFolder = { ApplicationData: 0 };
const Environment = { GetFolderPath: () => 'SpyGame.data', SpecialFolder: { ApplicationData: 0 } }, Directory = { CreateDirectory() { } };
const $asset = p => p.split('/').map(encodeURIComponent).join('/') + (ASSETV[p] ? '?v=' + ASSETV[p] : '');
const $ls = { get(k) { try { return localStorage.getItem(k); } catch (_) { return this.m?.[k] ?? null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (_) { (this.m ??= {})[k] = v; } }, del(k) { try { localStorage.removeItem(k); } catch (_) { if (this.m) delete this.m[k]; } } };
const File = { Exists: p => p.startsWith('Images/') ? IMAGES.has(p.slice(7)) : $ls.get(p) !== null, ReadAllLines: p => ($ls.get(p) ?? '').split('\n'), WriteAllLines: (p, l) => $ls.set(p, [...l].join('\n')), AppendAllText(p, s) { $ls.set(p, (($ls.get(p) ?? '') + s).slice(-20000)); }, Copy: (a, b) => $ls.set(b, $ls.get(a) ?? ''), Delete: p => $ls.del(p) };

// P2P 連線（WebRTC，使用 PeerJS）。房主的瀏覽器主持牌局，其他人直接連到房主。
// PeerJS 的公用伺服器只負責讓雙方找到彼此；想換成自己的伺服器或加中繼，改 config.js。
const $peers = new Set(), $newPeer = (...a) => { for (const p of $peers) if (p.destroyed) $peers.delete(p); const p = new Peer(...a); $peers.add(p); return p; };
const ROOM_PREFIX = 'diezhan-spy-', $peerOpt = () => ({ debug: 0, ...(globalThis.SPYGAME_PEER || {}) });
const $errText = e => ({ 'peer-unavailable': '找不到這個房間，請確認房號，並確定房主還開著網頁', 'network': '無法連到配對伺服器，請檢查網路', 'server-error': '配對伺服器暫時無法使用，請稍後再試', 'browser-incompatible': '這個瀏覽器不支援連線功能，請改用新版 Chrome、Edge、Firefox 或 Safari', 'webrtc': '連線被網路環境擋下，請換個網路再試' }[e && e.type] || '連線失敗：' + (e && (e.type || e.message) || '不明原因'));
const IPAddress = { Any: '' };
const Net = {
    code: '', status: '', changed() { const l = Session.Lobby; if (l && l.$last) l.Update(l.$last); },
    room: '',          // 加入別人房間時的房號
    link() { const u = new URL(location.href); u.search = ''; u.hash = ''; u.searchParams.set('room', this.code || this.room); return u.href; },
    /** 網址列帶著房號：重新整理會回到同一個房間；離開房間後清掉。 */
    mark(code) { if (this.closing) return; this.room = code; const u = new URL(location.href); if (code) u.searchParams.set('room', code); else u.searchParams.delete('room'); if (u.href !== location.href) history.replaceState(null, '', u.href); },
    /** 邀請按鈕：手機開啟分享選單（LINE、Messenger…），電腦直接複製網址。 */
    button() { const b = Theme.Button(navigator.share && $touch() ? '分享邀請連結' : '複製邀請連結', () => this.invite(), Theme.Blue, 19, 368, 46); b.Margin = new Thickness(0, 2, 0, 4); return b; },
    async invite() { if (navigator.share && $touch()) { try { await navigator.share({ title: '風聲', text: '來玩風聲！點這個網址就會進入我的房間', url: this.link() }); return; } catch (e) { if (e && e.name === 'AbortError') return; } } this.copy(); },
    async copy() { try { await navigator.clipboard.writeText(this.link()); $toast('已複製邀請連結，朋友點開網址就會直接進到這個房間'); } catch (_) { prompt('請複製這個連結傳給朋友', this.link()); } }
};
const $code = () => { const s = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r = crypto.getRandomValues(new Uint8Array(6)); return Array.from(r, x => s[x % s.length]).join(''); };
/** 座位憑證：同一個分頁重新整理後，用它回到自己的座位。 */
const $seatKey = room => { const k = 'spy-seat-' + room.trim().toUpperCase(); let t = null; try { t = sessionStorage.getItem(k); } catch (_) { } if (!t) { t = Guid.NewGuid().ToString('N'); try { sessionStorage.setItem(k, t); } catch (_) { } } return t; };
/** 房主端：取得房號並等待別人連進來。 */
class TcpListener {
    constructor() { this.q = new BlockingCollection(); this.off = false; }
    Start() { Net.code = ''; Net.status = '正在取得房號…'; this.open(0); }
    open(n) {
        if (this.off) return; const code = Net.code || $code(), p = this.peer = $newPeer(ROOM_PREFIX + code, $peerOpt());
        p.on('open', () => { if (this.off) return; n = 0; Net.code = code; Net.status = ''; Net.changed(); });
        p.on('connection', c => { const t = new TcpClient(c); c.on('open', () => this.q.Add(t)); });
        p.on('disconnected', () => { if (!this.off && !p.destroyed) $timer(() => { if (!this.off && !p.destroyed && p.disconnected) p.reconnect(); }, 2000); });       // 已連上的玩家不受影響，重連是為了讓人能再加入
        p.on('error', e => {
            if (this.off) return; if (e.type === 'unavailable-id' && !Net.code) { p.destroy(); this.open(n); return; }
            if (!Net.code) { Net.status = $errText(e); Net.changed(); }
            if (p.destroyed || !p.open) { p.destroy(); $timer(() => this.open(n + 1), Math.min(20000, 3000 * (n + 1))); }
        });
    }
    AcceptTcpClient() { return this.q.Take(); }
    Stop() { this.off = true; Net.code = ''; const p = this.peer; if (p) setTimeout(() => p.destroy(), 600); }
}
class TcpClient {
    constructor(conn) { this.buf = []; if (conn) this.attach(conn); }
    attach(c) { this.c = c; c.on('data', d => this.on ? this.on(d) : this.buf.push(d)); c.on('close', () => this.end()); c.on('error', () => this.end()); c.on('iceStateChanged', s => { if (s === 'failed' || s === 'closed') this.end(); }); }
    end() { this.dead = true; if (this.onend) this.onend(); }
    BeginConnect(code) {
        const done = new Promise(r => {
            const p = this.peer = $newPeer($peerOpt());
            p.on('open', () => { const c = p.connect(ROOM_PREFIX + code.trim().toUpperCase(), { reliable: true }); this.attach(c); c.on('open', () => r(true)); });
            p.on('error', e => { if (this.opened) return; this.err = $errText(e); r(true); });
        }); done.then(() => this.opened = true);
        return { AsyncWaitHandle: { WaitOne: () => Promise.race([done, $sleep(20000).then(() => false)]) } };
    }
    EndConnect() { if (this.err) throw new IOException(this.err); }
    Close() { if (this.c) this.c.close(); if (this.peer) this.peer.destroy(); }
}
/** 一條通道。3 秒一次心跳，12 秒沒消息視為斷線。 */
class TcpLink {
    constructor(t) { this.t = t; this.Received = null; this.Closed = null; this.closed = false; this.seen = performance.now(); }
    Start() {
        const t = this.t; t.on = d => { this.seen = performance.now(); let m; try { m = Wire.FromLine(d); } catch (_) { return; } if (!m || !m.Kind || m.Kind === 'ping') return; if (this.Received) this.Received(this, m); };
        t.onend = () => this.shut(); for (const d of t.buf.splice(0)) t.on(d); if (t.dead) { this.shut(); return; }
        const beat = () => { if (this.closed) return; if (performance.now() - this.seen > 12000) { this.shut(); return; } this.raw('{"Kind":"ping"}'); $timer(beat, 3000); }; $timer(beat, 3000);
    }
    raw(s) { try { if (this.t.c && this.t.c.open) this.t.c.send(s); } catch (_) { } }
    Send(m) { if (!this.closed) this.raw(Wire.ToLine(m)); }
    Close() { $timer(() => this.shut(), 400); }        // 稍等一下，讓最後的訊息送完
    shut() { if (this.closed) return; this.closed = true; this.t.Close(); const h = this.Closed; if (h) h(this); }
}

/** 音效與角色語音：Sounds 資料夾內的 mp3，換掉同名檔案就能更換。 */
class Sound {
    /** 先下載：語音排最前面，其餘音效在背景一個一個下載，播放時就不用等網路。 */
    static Ready(names) { this.want([...names], true); if (!this.all) { this.all = true; this.want([...SOUNDS].filter(x => !x.startsWith('語音_')), false); } }
    static want(l, first) { const q = this.q ??= [], had = this.had ??= new Set(); l = l.filter(x => SOUNDS.has(x) && !(this.url?.has(x)) && !(first ? had.has('!' + x) : had.has(x))); for (const x of l) { had.add(x); if (first) had.add('!' + x); } if (first) { this.q = [...l, ...q.filter(x => !l.includes(x))]; } else q.push(...l); while ((this.busy ?? 0) < 3 && this.q.length) { this.busy = (this.busy ?? 0) + 1; this.pull(); } }
    static async pull() { while (this.q.length) await this.get(this.q.shift()); this.busy--; }
    static el(name) { const m = this.m ??= new Map(); let l = m.get(name); if (!l) m.set(name, l = []); let a = l.find(x => x.paused || x.ended); if (!a) { if (l.length >= 6) a = l[0]; else l.push(a = new Audio(this.url?.get(name) ?? $asset('Sounds/' + name + '.mp3'))); } return a; }
    /** 還沒下載好就先下載這一個；超過 1.2 秒才到就不播，不要拖到別的畫面才出聲。 */
    static go(name, vol, live) { if (this.url?.has(name) || location.protocol === 'file:') { this.out(name, vol); return; } const t = performance.now(); this.get(name).then(ok => { if (ok && performance.now() - t < 1200 && !(live && live())) this.out(name, vol); }); }
    static out(name, vol) { const a = this.el(name); a.currentTime = 0; a.volume = Math.min(1, vol); const p = a.play(); if (p) p.catch(() => { }); }
    static get(n) { const g = this.ing ??= new Map(); let p = g.get(n); if (!p) { p = (async () => { try { const r = await fetch($asset('Sounds/' + n + '.mp3')); if (!r.ok) throw 0; (this.url ??= new Map()).set(n, URL.createObjectURL(await r.blob())); return true; } catch { g.delete(n); return false; } })(); g.set(n, p); } return p; }
    static Play(name) { if (Settings.Volume <= 0.001 || !SOUNDS.has(name)) return; this.go(name, Settings.Volume); }
    static Voice(name) { if (Settings.Volume <= 0.001) return '音量目前是 0%'; if (!SOUNDS.has(name)) return '找不到語音檔「' + name + '」'; const n = this.cut ?? 0; this.go(name, Settings.Volume * 1.25, () => (this.cut ?? 0) !== n); return null; }
    /** 等全部音效與圖片就緒；最多等 20 秒，網路太差也不會卡住。 */
    static async Settle(tell) {
        const l = [...SOUNDS].filter(x => !x.startsWith('語音_')), all = l.length + $pics.length, t = performance.now(); let n = 0, last = -1, over = false;
        const tick = () => { n++; const p = Math.floor(n * 100 / all); if (!over && p > last + 4) { last = p; tell(p); } };
        const q = [...l], run = async () => { while (q.length && !over) { const x = q.shift(); if (!this.url?.has(x)) await this.get(x); tick(); } };
        const work = Promise.all([...Array.from({ length: 6 }, run), ...$pics.map(i => i.decode().catch(() => { }).then(tick))]);
        if (location.protocol === 'file:') { over = true; return; } await Promise.race([work, new Promise(r => setTimeout(r, 20000 - (performance.now() - t)))]); over = true;
    }
    /** 停掉正在播、或還在下載等著要播的角色語音。 */
    static Hush() { this.cut = (this.cut ?? 0) + 1; for (const [n, l] of this.m ?? []) if (n.startsWith('語音_')) for (const a of l) a.pause(); }
}

// 由 tool/Tr.cs 從 C# 原始碼自動產生，請勿手動修改
class AiBrain{
 static EasyMistake=0.4;
 static Greed=2;
 static MadGreed=0.8;
 static ZealGreed=3;
 static HardDrive=1.25;
 static HardRevenge=0.3;
 static MadKill=2.5;
 static MadReckless=0.6;
 static SnakeHunt=2.4;
 static FirstBlood=80;
 static HardBluff=0.5;
 static NormalSlip=0.08;
 static NormalWit=0.6;
 me=0;
 lv=0;
 rng=null;
 pf=null;
 known=new Set([]);
 seen=new Map([]);
 probes=new Map([]);
 lastText=null;
 lastTarget=(-1);
 lastSender=(-1);
 lastTrans=0;
 v=null;
 grudge=null;
 tookMyself=false;
 exposed=false;
 pushed=false;
 sly=false;
 get Hard(){
return this.lv>=AiLevel.Hard;
}
 get Mad(){
return this.lv===AiLevel.Mad;
}
 get Thinks(){
return this.lv!==AiLevel.Easy;
}
 get Neutral(){
return this.v.Identity===Faction.Bystander;
}
 Observe(e,view){
this.v=view;
if(e.Type===Ev.TurnStart){this.roll=(-1);}
if(!this.v.Started){return;}
if(this.pf==null){this.InitGuess();}
if(e.Type===Ev.Join){
this.joined=e.Factions[0];
this.known.delete(e.Seat);
this.pf[e.Seat]=$L.ToArray($L.Select($L.Range(0,3),((k)=>k===this.joined?1:0)));
$C.setAdd(this.known,e.Seat);
this.Tidy();
}
for(let i=0;i<this.v.Seats.length;i++){if(this.v.Seats[i].Identity>=0&&this.v.Seats[i].Identity<3){this.Fix(i,this.v.Seats[i].Identity);}}
this.Remember(e.Card);
if(e.Cards!=null){for(let c of $it(e.Cards)){this.Remember(c);}}
{let p,none;switch(e.Type){
case Ev.PlayCard:
if(e.Func===Func.Probe&&e.Card!=null){$ds(this.probes,e.StackId,e.Card);}
break;
case Ev.ProbeResult:
if(e.Target===this.me){
this.exposed=true;
break;
}
p=this.v.Seats[e.Target].Probes==null?null:$L.LastOrDefault(this.v.Seats[e.Target].Probes);
if(p!=null&&p.By===e.Seat&&!p.Unsure&&p.Card!=null){
if(e.Flag){this.Fix(e.Target,p.Card.ProbeFaction);}
else {this.Exclude(e.Target,p.Card.ProbeFaction);}
}
break;
case Ev.DocRead:
none=e.Card.Color===CardColor.Red?Faction.Lurker:e.Card.Color===CardColor.Blue?Faction.Bureau:Faction.Bystander;
if(e.Flag){this.Exclude(e.Seat,none);}
else {this.Fix(e.Seat,none);}
break;
case Ev.Replaced:case Ev.Transferred:
this.pushed=e.Type===Ev.Transferred;
this.lastTarget=(-1);
this.lastText=this.v.Transit!=null&&this.v.Transit.FaceUp?this.v.Transit.Card:null;
break;
case Ev.Swap:case Ev.Unveil:
this.lastText=this.v.Transit!=null&&this.v.Transit.FaceUp?this.v.Transit.Card:null;
break;
case Ev.TakeId:
this.loose=true;
this.known.delete(e.Seat);
this.pf[e.Seat]=$L.ToArray(this.pf[e.Target]);
if($L.Max(this.pf[e.Seat])>0.9999){$C.setAdd(this.known,e.Seat);}
if(e.Seat===this.me){
this.known.delete(this.me);
this.Fix(this.me,this.v.Identity);
}
break;
case Ev.Reshuffle:
this.seen.clear();
break;
case Ev.Declare:
this.lastText=e.Trans===Trans.Text?e.Card:null;
this.lastTarget=e.Target;
this.lastSender=e.Seat;
this.lastTrans=e.Trans;
this.tookMyself=this.pushed=false;
break;
case Ev.Intercepted:
if(e.Seat===this.me){this.tookMyself=true;}
break;
case Ev.Refuse:
if(this.Thinks&&this.lastText!=null){this.Hint(e.Seat,this.lastText.Color,this.lastText.Mixed?(-0.5):this.Num(e.Seat,this.lastText.Color)>=2?(-4):(-1.8));}
break;
case Ev.Receive:
if(e.Seat===this.me&&e.Card!=null&&e.Card.Has(CardColor.Black)&&!(e.Card.Mixed&&this.Value$1(this.me,e.Card)>0)&&!this.tookMyself){
let by=e.Flag?this.lastSender:e.Target;
if(by>=0&&by!==this.me){this.grudge[by]+=e.Flag&&this.lastTrans!==Trans.Direct?0.5:1;}
}
if(!e.Flag){break;}
if(this.Thinks&&this.lastText!=null&&!this.pushed&&e.Seat!==this.lastSender&&!this.v.Seats[e.Seat].Locked&&!e.Card.Mixed){this.Hint(e.Seat,e.Card.Color,0.8);}
if(this.Thinks&&this.lastTrans===Trans.Direct&&this.lastTarget===e.Seat&&this.lastSender>=0&&e.Seat!==this.lastSender){
if(e.Card.Mixed){this.Hint(this.lastSender,e.Card.Color,0.2);}
else {if(e.Card.Has(CardColor.Black)){this.Relate(this.lastSender,e.Seat,(-0.8));}
else {
this.Hint(this.lastSender,e.Card.Color,0.5);
this.Hint(e.Seat,e.Card.Color,0.3);
}}
}
this.lastText=null;
this.lastTarget=(-1);
this.lastSender=(-1);
break;
case Ev.Burned:
if(this.Thinks&&e.Seat!==e.Target&&!e.Card.Mixed){this.Relate(e.Seat,e.Target,1.2);}
break;
case Ev.Negated:
if(this.Thinks){this.Relate(e.Seat,e.Target,(-0.4));}
break;
}}
}
 Deduce(){
if(this.v.Over){return;}
for(let s=0;s<this.v.Seats.length;s++){
if(s===this.me||!this.v.Seats[s].Alive||this.known.has(s)){continue;}
if(this.Num(s,CardColor.Red)>=3&&this.pf[s][0]>0){this.Exclude(s,Faction.Lurker);}
if(this.Num(s,CardColor.Blue)>=3&&this.pf[s][1]>0){this.Exclude(s,Faction.Bureau);}
let r=this.RoleOf(s);
if(r===Role.None||this.pf[s][2]<=0||this.known.has(s)){continue;}
if((AiBrain.Collects(r,CardColor.Red)||AiBrain.Collects(r,CardColor.Blue))&&this.Progress(s,r)>=AiBrain.Need(r)||r===Role.JiuJiu&&this.v.Seats[s].HandCount>=10){this.Exclude(s,Faction.Bystander);}
}
}
 Remember(c){
if(c!=null){$ds(this.seen,c.Id,c);}
}
 joined=(-1);
 Members(f){
return this.v.Setup[f]+(this.joined===f?1:0)-(this.joined>=0&&f===2?1:0);
}
 InitGuess(){
let n=this.v.Seats.length;
this.pf=$arr(n,null);
this.grudge=$arr(n,0);
for(let i=0;i<n;i++){this.pf[i]=$L.ToArray($L.Select($L.Range(0,3),((f)=>(this.Members(f)-(f===this.v.Identity?1:0))/(n-1))));}
this.Fix(this.me,this.v.Identity);
}
 Fix(s,f){
if(!$C.setAdd(this.known,s)&&this.pf[s][f]>0.5){return;}
for(let k=0;k<3;k++){this.pf[s][k]=k===f?1:0;}
this.Tidy();
}
 Exclude(s,f){
if(this.known.has(s)){return;}
this.pf[s][f]=0;
this.Tidy();
if(this.loose){
let sum=$L.Sum(this.pf[s]);
for(let k=0;k<3;k++){this.pf[s][k]=sum<=0?0.33333333333333331:this.pf[s][k]/sum;}
if($L.Max(this.pf[s])>0.9999){$C.setAdd(this.known,s);}
}
}
 Tidy(){
for(let again=!this.loose;again;){
again=false;
for(let f=0;f<3;f++){
let left=this.Members(f)-$L.Count(this.known,((s)=>this.pf[s][f]>0.5));
let can=$L.ToList($L.Where($L.Range(0,this.pf.length),((s)=>!this.known.has(s)&&this.pf[s][f]>0)));
if(left<=0){for(let s of $it(can)){this.pf[s][f]=0;}}
else {if(can.length===left){for(let s of $it(can)){
for(let k=0;k<3;k++){this.pf[s][k]=k===f?1:0;}
}}}
}
for(let s=0;s<this.pf.length;s++){
if(this.known.has(s)){continue;}
let sum=$L.Sum(this.pf[s]);
if(sum<=0){
this.pf[s]=[0.33333333333333331,0.33333333333333331,0.33333333333333331];
continue;
}
for(let k=0;k<3;k++){this.pf[s][k]/=sum;}
if($L.Max(this.pf[s])>0.9999){
$C.setAdd(this.known,s);
again=true;
}
}
}
}
 loose=false;
 Lean(s,f,w){
if(this.known.has(s)||this.pf[s][f]<=0){return;}
if(!this.Hard){w*=0.6;}
let sum=0;
this.pf[s][f]=Math.max(0.0001,this.pf[s][f])*Math.exp(w);
for(let k=0;k<3;k++){sum+=this.pf[s][k];}
for(let k=0;k<3;k++){
this.pf[s][k]/=sum;
if(this.pf[s][k]>0){this.pf[s][k]=Math.max(0.02,Math.min(0.97,this.pf[s][k]));}
}
}
 Hint(s,c,w){
if(c!==CardColor.Black){this.Lean(s,c===CardColor.Red?0:1,w);}
}
 Relate(a,b,w){
let x=$L.ToArray(this.pf[a]),y=$L.ToArray(this.pf[b]);
for(let f=0;f<2;f++){
this.Lean(a,f,w*(y[f]-y[1-f]));
this.Lean(b,f,w*(x[f]-x[1-f]));
}
}
 Ally(s){
return s===this.me?1:this.Neutral?0:this.Prob(s,this.v.Identity);
}
 Foe(s){
return s===this.me||this.Neutral?0:this.Prob(s,this.v.Identity===Faction.Lurker?Faction.Bureau:Faction.Lurker);
}
 Prob(s,f){
if(f===Faction.None){return 0;}
if(this.Thinks||this.known.has(s)){return this.pf[s][f];}
let total=this.v.Seats.length-1,left=this.Members(f)-(this.v.Identity===f?1:0);
return this.pf[s][f]<=0?0:left/total;
}
 Num(s,c){
return s===this.assume&&c===CardColor.Black?2:$L.Count(this.v.Seats[s].Intel,((x)=>x.Has(c)));
}
 RoleOf(s){
return this.v.Seats[s].Role;
}
 Askable(s){
return !this.known.has(s)&&this.RoleOf(s)!==Role.LaoGui;
}
 get MyHurt(){
return this.Mad?AiBrain.Wary:AiBrain.Calm;
}
 static Step(t,have,need){
let left=need-have;
return left<=1?t[2]:left===2?t[1]:left===3?t[0]:1;
}
 Stands(k){
return !$L.Any(this.v.Stack,((x)=>x.Func===Func.Expose&&x.Target===k.Id&&this.Stands(x)));
}
 Coming1(f,target){
return $L.Count(this.v.Stack,((k)=>k.Func===f&&k.Target===target&&this.Stands(k)));
}
 Doomed(s){
return !this.v.Seats[s].Armored&&this.Num(s,CardColor.Black)-this.Coming1(Func.Burn,s)>=2;
}
 NoNeed(f){
let tr=this.v.Transit;
return f===Func.Intercept&&($L.Any(this.v.Stack,((k)=>k.Func===f&&k.Seat===this.me&&this.Stands(k)))||tr!=null&&tr.At===this.me&&tr.Sender!==this.me);
}
 Snake(){
if(this.AnyDead){return 0;}
for(let s=0;s<this.v.Seats.length;s++){if(s!==this.me&&this.v.Seats[s].Alive&&this.RoleOf(s)===Role.Viper){return this.Prob(s,Faction.Bystander);}}
return 0;
}
 Hunt(s){
if(s===this.me){return 0;}
let r=this.RoleOf(s);
if(r===Role.None||!this.Thinks&&r!==Role.Viper){return 0;}
let n=this.Prob(s,Faction.Bystander);
if(n<0.01){return 0;}
let hand=this.v.Seats[s].HandCount;
switch(r){
case Role.Viper:
return this.AnyDead?0:2.4*n;
case Role.HuangQue:case Role.DaoFeng:case Role.XiaoMaGe:case Role.Killer:
return this.AnyDead?0.7*n:0;
case Role.JiuJiu:
return hand>=7?0.7*n:0;
case Role.LaoJin:case Role.Beret:case Role.SteelK:
return hand>=7?0.4*n:0;
case Role.XiaoBai:
return this.AnyDead?0:(-0.6)*n;
case Role.FuPing:
return this.AnyDead?(-0.6)*n:0;
case Role.LaoGui:
return hand>=3?(-0.4)*n:0;
default:
return 0;
}
}
 Value(s,c){
if(c===CardColor.Black&&this.v.Seats[s].Armored){return 0;}
let x=this.Plain(s,c);
let k=Math.min(2,this.Num(s,c));
let snake=this.RoleOf(this.me)===Role.Viper&&this.Neutral?0:this.Snake();
if(s!==this.me&&c===CardColor.Black&&!(this.Neutral&&(this.RoleOf(this.me)===Role.Viper||this.RoleOf(this.me)===Role.XiaoBai))){return x+AiBrain.Hurt[k]*this.Hunt(s)*(this.Mad?1.6:1)+(k===2&&this.Thinks?snake*80*(1-this.Ally(s)):0);}
if(snake>0&&x>=60&&!(c===CardColor.Black&&k===2)){return x*(1-2*snake);}
return x;
}
 Plain(s,c){
let k=this.Num(s,c);
let b=Math.min(2,k);
let angry=this.Hard&&s!==this.me&&c===CardColor.Black?0.3*AiBrain.Hurt[b]*Math.min(2,this.grudge[s])*(this.Neutral?0.5:1-this.Ally(s)):0;
if(this.Neutral&&s!==this.me&&c===CardColor.Black&&$L.Count(this.Living())===2){return AiBrain.Hurt[b];}
if(this.Neutral){return s===this.me?this.MyMission(c):this.OthersMission(s,c)+(this.Mad&&c===CardColor.Black&&this.OthersMission(s,c)>=0?0.5*AiBrain.Hurt[b]:0)+(this.RoleOf(this.me)===Role.Viper?0:angry);}
if(this.lv===AiLevel.Easy&&s!==this.me&&c===CardColor.Black&&k>=2&&!this.MustStop(s)&&!(this.RoleOf(s)===Role.Viper&&!this.AnyDead)){return (-15);}
if(this.Mad&&s!==this.me&&c===CardColor.Black){return AiBrain.Hurt[b]*(2.5*this.Foe(s)-this.Ally(s)+0.6*(1-this.Foe(s)-this.Ally(s)))+angry;}
if(c===CardColor.Black){return s===this.me?-(this.MyHurt[b]):AiBrain.Hurt[b]*(this.Foe(s)-this.Ally(s)+0.15*(1-this.Foe(s)-this.Ally(s)))+angry;}
let mine=(c===CardColor.Red)===(this.v.Identity===Faction.Lurker);
let x=mine?this.Ally(s)*(s===this.me?AiBrain.MyWin:AiBrain.Win)[Math.min(2,k)]*(this.Hard?1.25:1):-(this.Foe(s))*AiBrain.Win[Math.min(2,k)];
if(mine&&this.Ally(s)<0.05){x-=1;}
let n=s===this.me?0:1-this.Ally(s)-this.Foe(s);
let r=this.RoleOf(s);
if(n>0.01&&AiBrain.Collects(r,c)){x-=n*AiBrain.Step(AiBrain.Win,this.Progress(s,r),AiBrain.Need(r));}
return x;
}
 Value$1(s,c){
if(!c.Mixed){return this.Value(s,c.Color);}
let black=this.Value(s,CardColor.Black);
if(this.Neutral&&s===this.me&&this.RoleOf(this.me)===Role.LiuJie&&this.Num(this.me,CardColor.Black)<2){return black;}
let main=this.Value(s,c.Color);
return main+black*(1-Math.min(1,Math.abs(main)/100));
}
 OutToKill(s){
return this.v!=null&&this.pf!=null&&s>=0&&s!==this.me&&this.v.Seats[s].Alive&&this.Num(s,CardColor.Black)>=2&&this.Value(s,CardColor.Black)>20;
}
 MustStop(s){
return this.Foe(s)>0.9&&this.Num(s,this.v.Identity===Faction.Lurker?CardColor.Blue:CardColor.Red)>=2;
}
 get Danger(){
return !this.Neutral&&$L.Any($L.Range(0,this.v.Seats.length),((s)=>s!==this.me&&this.v.Seats[s].Alive&&this.Foe(s)>0.35&&this.Num(s,this.v.Identity===Faction.Lurker?CardColor.Blue:CardColor.Red)>=2));
}
 Bluff(c,target){
if(!this.sly||this.Neutral||this.exposed||c.Mixed||c.Has(CardColor.Black)||target<0){return 0;}
if($L.Any(this.v.Seats,((x)=>Math.max($L.Count(x.Intel,((i)=>i.Color===CardColor.Red)),$L.Count(x.Intel,((i)=>i.Color===CardColor.Blue)))>=2))){return 0;}
if($L.Any(this.Living(),((s)=>this.Num(s,CardColor.Black)>=2))){return 0;}
return (c.Color===CardColor.Red)!==(this.v.Identity===Faction.Lurker)&&this.Num(target,c.Color)===0?2.5:0;
}
 static Collects(r,c){
return (r===Role.Coder||r===Role.EMei||r===Role.DaiLi)&&c===CardColor.Blue||(r===Role.LaoQiang||r===Role.Chief||r===Role.Holmes)&&c===CardColor.Red||r===Role.QiBai&&c!==CardColor.Black||r===Role.LiuJie;
}
 Progress(s,r){
return r===Role.Coder||r===Role.EMei||r===Role.DaiLi?this.Num(s,CardColor.Blue):r===Role.LaoQiang||r===Role.Chief||r===Role.Holmes?this.Num(s,CardColor.Red):r===Role.LiuJie?this.v.Seats[s].Intel.length:this.Num(s,CardColor.Red)+this.Num(s,CardColor.Blue);
}
 get Alone(){
return $L.FirstOrDefault($L.Where(this.v.Seats,((x,i)=>i!==this.me&&x.Alive)))==null;
}
 get Hopeless(){
let r=this.RoleOf(this.me);
return this.Alone&&this.Neutral&&(r===Role.ShanLing||r===Role.Killer||r===Role.Beauty||r===Role.Tuxedo||r===Role.Viper||r===Role.LaoGui||r===Role.FuPing||r===Role.BlackRose||r===Role.Perfume||r===Role.DaoFeng||r===Role.HuangQue||r===Role.XiaoMaGe);
}
 static Need(r){
return r===Role.LiuJie?6:r===Role.QiBai?5:3;
}
 get AnyDead(){
return $L.Any(this.v.Seats,((x)=>x.Killed));
}
 MyMission(c){
let r=this.RoleOf(this.me);
let b=this.Num(this.me,CardColor.Black);
if(this.Hopeless){return c===CardColor.Black?20:0;}
let dead=-(this.MyHurt[Math.min(2,b)]);
if(this.Bold&&c===CardColor.Black){
let z=this.Embrace(b);
if(z>(-99999)){return z;}
}
if(this.Bold&&c!==CardColor.Black&&r===Role.Perfume){return this.Hoarded(c);}
if(this.Bold&&c!==CardColor.Black&&AiBrain.Collects(r,c)&&r!==Role.LiuJie){return AiBrain.Step(AiBrain.Quest,this.Progress(this.me,r),AiBrain.Need(r));}
if(r===Role.XiaoBai&&!this.AnyDead){dead=AiBrain.Step(AiBrain.Win,b,3);}
if(r===Role.LaoGui&&$L.Count(this.v.Hand,((x)=>x.Color===CardColor.Red))>=3){dead=AiBrain.Step(AiBrain.Win,b,3);}
if(r===Role.FuPing&&this.AnyDead){dead=AiBrain.Step(AiBrain.Win,b,3);}
if(r===Role.Beauty&&b>=1){dead*=1.5;}
if(r===Role.LiuJie&&b<2){return AiBrain.Step(this.Bold?AiBrain.Quest:AiBrain.MyWin,this.v.Seats[this.me].Intel.length,6)-(c===CardColor.Black?1:0);}
if(c===CardColor.Black){return dead;}
return AiBrain.Collects(r,c)?AiBrain.Step(AiBrain.MyWin,this.Progress(this.me,r),AiBrain.Need(r)):0;
}
 OthersMission(s,c){
let k=Math.min(2,this.Num(s,c));
let r=this.RoleOf(this.me);
if(c!==CardColor.Black){
let w=-(this.Prob(s,c===CardColor.Red?Faction.Lurker:Faction.Bureau))*AiBrain.Win[k];
let o=this.RoleOf(s)===Role.None?null:Roles.Get(this.RoleOf(s));
if(o!=null&&!this.v.Seats[s].RoleUp){o=null;}
if(r===Role.Beauty&&this.Num(this.me,CardColor.Black)<=1&&o!=null){return o.Male?-(w):w;}
if(r===Role.Tuxedo&&o!=null){return o.Female?-(w):w;}
if(r===Role.Viper&&!this.AnyDead){return -(w);}
if(this.Bold&&r===Role.BlackRose&&this.Wealth(s)<3){return w+2.5;}
return w;
}
if(this.Bold){
let z=this.Strike(s,k);
if(z>(-99999)){return z;}
}
if(r===Role.Viper){return this.AnyDead?0.2*AiBrain.Hurt[k]:-(AiBrain.Hurt[k]);}
if(r===Role.Beauty||r===Role.Tuxedo){return 0.1;}
if(r===Role.HuangQue||r===Role.XiaoMaGe||r===Role.DaoFeng||r===Role.Killer||r===Role.ShanLing||r===Role.Perfume||r===Role.FuPing&&!this.AnyDead){return AiBrain.Hurt[k]*(r===Role.ShanLing&&this.Num(s,CardColor.Red)+this.Num(s,CardColor.Blue)>0?0.2:1);}
if(r===Role.BlackRose){return AiBrain.Hurt[k]*(this.Num(s,CardColor.Red)+this.Num(s,CardColor.Blue)>=3?1.4:(-0.1));}
if(r===Role.XiaoBai){return this.AnyDead?0.6*AiBrain.Hurt[k]:(-0.6)*AiBrain.Hurt[k];}
return 0.15*AiBrain.Hurt[k];
}
 Guess(t){
let c=$arr(5,0);
for(let i=0;i<5;i++){c[i]=this.v.Mix==null?1:this.v.Mix[t*5+i];}
if(this.Hard){for(let x of $it([...this.seen.values()])){if(x.Trans===t){
let i=Card.Tint(x);
c[i]=Math.max(0.5,c[i]-1);
}}}
let sum=Math.max(1,$L.Sum(c));
return $L.ToArray($L.Select(c,((x)=>x/sum)));
}
 UnknownValue(s,t){
let g=this.Guess(t);
let x=0;
for(let i=0;i<5;i++){if(g[i]>0){x+=g[i]*this.Value$1(s,AiBrain.Tints[i]);}}
return x;
}
 Suspect(from,t){
let k=Math.max(0.25,1+(this.Hard?0.9:0.5)*(this.Foe(from)-this.Ally(from))+(this.Mad?0.6*(1-this.Ally(from)):0)),x=0,sum=0;
let g=this.Guess(t);
for(let i=0;i<5;i++){
let w=g[i]*(AiBrain.Tints[i].Has(CardColor.Black)?k:1);
sum+=w;
if(w>0){x+=w*this.Value$1(this.me,AiBrain.Tints[i]);}
}
return sum>0?x/sum:0;
}
 Takes(s,c,t,forced){
if(forced||this.v.Seats[s].Locked){return 1;}
if(t===Trans.Text){
if(c===CardColor.Black){return this.RoleOf(s)===Role.LiuJie||this.RoleOf(s)===Role.XiaoBai?0.2:0.02;}
let p=this.Prob(s,c===CardColor.Red?Faction.Lurker:Faction.Bureau);
return this.Hard?0.55+0.4*p:0.1+0.85*p;
}
let b=this.Num(s,CardColor.Black);
return b===0?0.75:b===1?0.5:0.08;
}
 Takes$1(s,c,t,forced){
let p=this.Takes(s,c.Color,t,forced);
if(!c.Mixed||t!==Trans.Text||forced||this.v.Seats[s].Locked){return p;}
let b=this.Num(s,CardColor.Black);
return this.Num(s,c.Color)>=2?p:p*(b===0?0.8:b===1?0.5:0.05);
}
 SendValue(c,target,lockOn){
if(this.lv===AiLevel.Easy&&!this.Neutral&&c.Has(CardColor.Black)&&target>=0&&target!==this.me&&this.Num(target,CardColor.Black)>=2&&!this.MustStop(target)&&!(this.RoleOf(target)===Role.Viper&&!this.AnyDead)){return (-50);}
if(this.lv===AiLevel.Easy&&c.Color===CardColor.Black&&c.Trans===Trans.Direct&&target>=0&&target!==this.me&&this.Ally(target)>0.95){return (-40);}
let sum=0,left=1;
if(c.Trans===Trans.Direct){
if(target>=0){
let q=this.Takes$1(target,c,c.Trans,target===lockOn);
sum=q*this.Value$1(target,c);
left=1-q;
}
}
else {for(let i=1,s=this.me;i<this.v.Seats.length;i++){
s=(s+1)%this.v.Seats.length;
if(!this.v.Seats[s].Alive){continue;}
let q=this.Takes$1(s,c,c.Trans,s===lockOn);
sum+=left*q*this.Value$1(s,c);
left*=1-q;
}}
return sum+left*this.Value$1(this.me,c)-this.Keep(c);
}
 Keep(c){
let k=c.Func===Func.Doc?0:c.Func===Func.Expose||c.Func===Func.Intercept||c.Func===Func.Reinforce?0.8:c.Func===Func.Burn||c.Func===Func.Swap||c.Func===Func.Transfer?0.7:c.Func===Func.Decode||c.Func===Func.Lock?0.5:0.2;
if(this.Hard&&(c.Func===Func.Intercept||c.Func===Func.Lure||c.Func===Func.Expose)&&this.Danger){k+=c.Func===Func.Intercept?6:3;}
if(this.Neutral&&this.RoleOf(this.me)===Role.LaoGui&&c.Color===CardColor.Red){k+=4;}
if(this.Neutral&&(this.RoleOf(this.me)===Role.LaoJin||this.RoleOf(this.me)===Role.Beret)&&c.Color!==CardColor.Black&&$L.Count(this.v.Hand,((x)=>x.Color===c.Color))<=3){k+=6;}
let r=this.RoleOf(this.me);
if(c.Has(CardColor.Black)&&(r===Role.BlackRose||r===Role.LaoJin||r===Role.Killer||r===Role.HuangQue||r===Role.XiaoMaGe||r===Role.DaiLi||r===Role.Holmes||r===Role.Beret)){k+=0.5;}
if(this.Neutral&&r===Role.SteelK&&c.Func===Func.Expose){k+=6;}
return k;
}
 static Fallback(q){
if(q.Kind===AskKind.Respond||q.Kind===AskKind.Skill){return $init(new Answer(),$o1=>{$o1.AskId=q.Id;$o1.OptionId=(-1);});}
if(q.Kind===AskKind.Choice||q.Kind===AskKind.Role){return $init(new Answer(),$o1=>{$o1.AskId=q.Id;$o1.OptionId=0;});}
if(q.Kind===AskKind.Pick){return $init(new Answer(),$o1=>{$o1.AskId=q.Id;$o1.Picks=$L.ToList($L.Range(0,q.Min));});}
let o=($L.FirstOrDefault(q.Options,((x)=>x.Kind===OptKind.Send||x.Kind===OptKind.EndTurn||x.Kind===OptKind.No))??q.Options[0]);
return AiBrain.Use(o,o.Targets==null?(-1):o.Targets[0],q);
}
 static Use(o,target,q){
return $init(new Answer(),$o1=>{$o1.AskId=q.Id;$o1.OptionId=o.Id;$o1.Target=target;});
}
 CardOf(o){
let c=$L.First(this.v.Hand,((x)=>x.Id===o.CardId));
if(o.Kind!==OptKind.Send||o.Skill===Skill.None){return c;}
return $init(new Card(),$o1=>{$o1.Id=c.Id;$o1.Func=c.Func;$o1.Color=c.Color;$o1.Mixed=c.Mixed;$o1.Trans=Trans.Direct;$o1.ProbeText=c.ProbeText;});
}
 SendValue$1(o,t,lockOn){
return this.SendValue(this.CardOf(o),t,o.Skill===Skill.HeiWen?t:lockOn)-(o.Skill===Skill.None?0:2.5);
}
 Decide(q,view){
this.v=view;
if(this.v.Started&&this.pf==null){this.InitGuess();}
if(this.pf!=null&&(q.Kind===AskKind.Main||q.Kind===AskKind.Respond||q.Kind===AskKind.Receive)){this.Deduce();}
switch(q.Kind){
case AskKind.Role:
return AiBrain.Use(q.Options[this.rng.Next($L.Count(q.Options,((o)=>o.Role!==Role.None)))],(-1),q);
case AskKind.Mulligan:
return AiBrain.Use(q.Options[this.WantsNewHand()?0:1],(-1),q);
case AskKind.Receive:
return AiBrain.Use(q.Options[this.WantsIt()?0:1],(-1),q);
case AskKind.Main:
return this.DecideMain(q);
case AskKind.Skill:
return AiBrain.Use(q.Options[this.WantsSkill(q)?0:1],(-1),q);
case AskKind.Target:
return AiBrain.Use(q.Options[0],this.SkillTarget(q.Options[0].Targets,q.Skill),q);
case AskKind.Choice:
return AiBrain.Use(q.Options[this.SkillChoice(q)],(-1),q);
case AskKind.Pick:
return $init(new Answer(),$o1=>{$o1.Picks=this.SkillPick(q);});
default:
return (this.Respond(q)??$init(new Answer(),$o1=>{$o1.OptionId=(-1);}));
}
}
 WantsNewHand(){
if(this.Zeal&&this.RoleOf(this.me)===Role.SteelK){return !$L.Any(this.v.Hand,((c)=>c.Func===Func.Expose));}
if(this.lv===AiLevel.Easy){return this.rng.Next(3)===0;}
return $L.All(this.v.Hand,((c)=>c.Has(CardColor.Black)))||$L.All(this.v.Hand,((c)=>this.Keep(c)<0.4))||this.Hard&&$L.Sum(this.v.Hand,((c)=>this.Keep(c)))<1.1;
}
 WantsIt(){
let t=this.v.Transit;
if(t.Card!=null&&Math.abs(this.Value$1(this.me,t.Card))>=60){return this.Value$1(this.me,t.Card)>0;}
if(this.lv===AiLevel.Easy&&this.rng.NextDouble()<0.4){
if(this.rng.NextDouble()<0.1){return this.rng.Next(2)===0;}
if(t.Card!=null){return this.Value$1(this.me,t.Card)>0;}
return this.Num(this.me,CardColor.Black)<2&&this.rng.Next(4)>0;
}
if(!this.Hard&&this.rng.NextDouble()<0.08){return this.rng.Next(2)===0;}
let mine=t.Card!=null?this.Value$1(this.me,t.Card):this.Suspect(t.Sender,t.Trans);
let pass=0,left=1;
if(t.Trans!==Trans.Direct){for(let s=this.me,i=0;i<this.v.Seats.length;i++){
s=(s+t.Dir+this.v.Seats.length)%this.v.Seats.length;
if(s===t.Sender){break;}
if(!this.v.Seats[s].Alive||this.v.Seats[s].Lured){continue;}
let c=t.Card;
let p=t.Card!=null?this.Takes$1(s,c,t.Trans,false):0.4;
pass+=left*p*(t.Card!=null?this.Value$1(s,c):this.UnknownValue(s,t.Trans));
left*=1-p;
}}
pass+=left*(t.Card!=null?this.Value$1(t.Sender,t.Card):this.UnknownValue(t.Sender,t.Trans));
if(t.Card==null&&this.Num(this.me,CardColor.Black)<2&&(!this.Neutral||$L.Any($L.Range(0,2),((i)=>this.MyMission(i)>0)))){mine+=this.Zeal?3:this.Mad?0.8:2;}
return mine>(this.Hard?pass:pass*0.85)+0.05;
}
 DecideMain(q){
let sends=$L.ToList($L.Where(q.Options,((o)=>o.Kind===OptKind.Send)));
let plays=$L.ToList($L.Where(q.Options,((o)=>o.Kind===OptKind.Play)));
let end=$L.FirstOrDefault(q.Options,((o)=>o.Kind===OptKind.EndTurn));
let spare=this.v.Sent||this.v.Hand.length>1;
let hoard=this.Neutral&&(this.RoleOf(this.me)===Role.JiuJiu||this.RoleOf(this.me)===Role.LaoJin||this.RoleOf(this.me)===Role.Beret);
if(this.Alone){
let _x;
return sends.length>0?this.BestSend(sends,q,0.1,{get v(){return _x;},set v($){_x=$;}}):end!=null?AiBrain.Use(end,(-1),q):AiBrain.Fallback(q);
}
let sk=this.UseSkill(q);
if(sk!=null){return sk;}
if(sends.length===0&&end==null){return AiBrain.Fallback(q);}
let extra=this.Extra(plays,spare,hoard,q);
if(extra!=null){return extra;}
let chain=spare?this.Chain(plays,q):null;
if(chain!=null){return chain;}
if(this.lv===AiLevel.Easy){
if(spare){
let burn=this.Burn(plays,q);
if(burn!=null&&this.rng.Next(3)>0){return burn;}
if(!hoard&&this.rng.NextDouble()<0.35){for(let o of $it($L.OrderBy($L.Where(plays,((x)=>x.Func===Func.Probe||x.Func===Func.Lock)),((x)=>this.rng.Next())))){
let t=$L.ToList($L.Where(o.Targets,((x)=>o.Func===Func.Probe?this.Askable(x):this.Ally(x)<0.9)));
if(t.length>0){return AiBrain.Use(o,t[this.rng.Next(t.length)],q);}
}}
}
if(sends.length===0){return AiBrain.Use(end,(-1),q);}
let _;
if(this.rng.NextDouble()<0.4){
let pool=[];
for(let o of $it(sends)){for(let t of $it((o.Targets??[(-1)]))){if(o.Skill===Skill.None&&this.SendValue(this.CardOf(o),t,(-1))>(-6)&&!this.WasteLock(o,t)){pool.push(({Key:o,Value:t}));}}}
if(pool.length>0){
let s=pool[this.rng.Next(pool.length)];
return AiBrain.Use(s.Key,s.Value,q);
}
}
return this.BestSend(sends,q,5,{get v(){return _;},set v($){_=$;}});
}
if(spare){
let b=this.Burn(plays,q);
if(b!=null){return b;}
for(let o of $it($L.Where(plays,((x)=>x.Func===Func.Probe&&!hoard&&!(this.Neutral&&this.RoleOf(this.me)!==Role.LiuJie&&!this.Curious))))){
if(!this.v.Sent&&this.v.Hand.length<=2&&!this.Hard){break;}
let pfac=this.CardOf(o).ProbeFaction;
if(this.Members(pfac)===0){continue;}
let t=$L.ToList($L.OrderBy($L.Where(o.Targets,((x)=>this.Askable(x)&&this.pf[x][pfac]>0)),((x)=>Math.abs(this.pf[x][pfac]-0.5)-(this.RoleOf(x)===Role.Viper&&!this.AnyDead?0.4:0)-(this.Hard?0.3*Math.min(2,this.grudge[x]):0)+this.rng.NextDouble()*0.05)));
if(t.length>0){return AiBrain.Use(o,t[0],q);}
let gain=this.RoleOf(this.me)===Role.Chief||this.RoleOf(this.me)===Role.LiuJie;
let ghost=o.Targets.findIndex(((x)=>this.RoleOf(x)===Role.LaoGui));
if(gain&&ghost>=0&&this.v.Seats[this.me].RoleUp&&this.CardOf(o).ProbeEffect===ProbeEffect.Discard&&this.Ally(o.Targets[ghost])<0.5&&(this.RoleOf(this.me)===Role.Chief||this.v.Seats[o.Targets[ghost]].HandCount>0)){return AiBrain.Use(o,o.Targets[ghost],q);}
}
}
if(sends.length===0){return AiBrain.Use(end,(-1),q);}
let best;
let send=this.BestSend(sends,q,this.Hard?0.1:2,{get v(){return best;},set v($){best=$;}});
if(spare){
let lb=best+(this.Hard?2.5:3);
let lk=null;
let lt=(-1);
for(let l of $it($L.Where(plays,((x)=>x.Func===Func.Lock)))){for(let o of $it($L.Where(sends,((x)=>x.CardId!==l.CardId)))){for(let s of $it(l.Targets)){
if(o.Targets!=null&&!$C.has(o.Targets,s)){continue;}
let x=this.SendValue$1(o,s,s)-this.Precious(this.CardOf(o))-this.Keep(this.CardOf(l))-(l.Skill===Skill.BianZhuang?6:0);
if(x>lb){
lb=x;
lt=s;
lk=l;
}
}}}
if(lk!=null){return AiBrain.Use(lk,lt,q);}
}
let ch=$L.FirstOrDefault(plays,((x)=>x.Func===Func.Chaos));
if(ch!=null&&spare&&best<(-1)&&this.Num(this.me,CardColor.Black)<2){return AiBrain.Use(ch,(-1),q);}
return send;
}
 Fresh(s){
let x=0,sum=0;
for(let i=0;i<15;i++){
let m=this.v.Mix==null?1:this.v.Mix[i];
sum+=m;
x+=m*this.Value$1(s,AiBrain.Tints[i%5]);
}
return x/sum;
}
 static Twice(f){
return f===Func.Decode||f===Func.Transfer||f===Func.Swap;
}
 Extra(plays,spare,hoard,q){
let o=$L.FirstOrDefault(plays,((x)=>x.Func===Func.Reinforce&&x.Skill===Skill.None));
if(o!=null&&this.v.DeckCount+this.v.DiscardCount>=8&&!(this.lv===AiLevel.Easy&&this.rng.Next(3)===0)){return AiBrain.Use(o,(-1),q);}
if(!spare){return null;}
o=$L.FirstOrDefault(plays,((x)=>x.Func===Func.Weigh&&x.Skill===Skill.None));
if(o!=null&&!hoard){
let rest=$L.ToList($L.Where(this.v.Hand,((c)=>c.Id!==o.CardId)));
if(rest.length>=2&&($L.Average(rest,((c)=>this.Keep(c)))<0.45||!this.v.Sent&&$L.All(rest,((c)=>c.Has(CardColor.Black)))&&this.Num(this.me,CardColor.Black)>=2)){return AiBrain.Use(o,(-1),q);}
}
o=$L.FirstOrDefault(plays,((x)=>x.Func===Func.Gamble&&x.Skill===Skill.None));
if(o==null||this.lv===AiLevel.Easy&&this.rng.Next(2)===0){return null;}
let t=$L.First($L.OrderByDescending(o.Targets,((s)=>this.Fresh(s))));
return this.Fresh(t)>(this.lv===AiLevel.Easy?0:1.5)?AiBrain.Use(o,t,q):null;
}
 WasteLock(o,t){
let c=this.CardOf(o);
if(c.Trans!==Trans.Direct||o.Targets==null||t<0||this.v.Seats[t].Locked){return false;}
return $L.Any(o.Targets,((s)=>this.v.Seats[s].Locked&&this.SendValue(c,s,(-1))>=this.SendValue(c,t,(-1))-3));
}
 BestSend(sends,q,noise,best){
best.v=(-Infinity);
let bo=null;
let bt=(-1);
for(let o of $it(sends)){for(let t of $it((o.Targets??[(-1)]))){
if(this.WasteLock(o,t)){continue;}
let mc=this.CardOf(o);
let x=this.SendValue$1(o,t,(-1));
if(o.Skill===Skill.None&&t>=0&&!this.v.Seats[t].Locked&&this.CanBoomerang(mc)){x=Math.max(x,this.Boomerang(mc)-0.05*Math.max(0,this.Value$1(t,mc)));}
x+=-(this.Precious(mc))+this.Bluff(mc,t)+this.rng.NextDouble()*noise;
if(x>best.v){
best.v=x;
bo=o;
bt=t;
}
}}
return AiBrain.Use(bo,bt,q);
}
 Burn(plays,q){
let o=$L.FirstOrDefault(plays,((x)=>x.Func===Func.Burn));
if(o==null){return null;}
if($C.has(o.Targets,this.me)&&this.Doomed(this.me)&&this.Value(this.me,CardColor.Black)<0){return AiBrain.Use(o,this.me,q);}
if(this.Neutral){
if((this.RoleOf(this.me)===Role.Viper||this.Bold&&this.RoleOf(this.me)===Role.XiaoBai)&&!this.AnyDead){for(let t of $it(o.Targets)){if(this.Doomed(t)){return AiBrain.Use(o,t,q);}}}
return null;
}
let his=this.v.Identity===Faction.Lurker?CardColor.Blue:CardColor.Red;
if(this.Thinks){for(let t of $it(o.Targets)){if(t!==this.me&&this.Foe(t)>=0.7&&this.Num(t,his)>=2&&this.Num(t,CardColor.Black)<2&&$L.Any(this.v.Seats[t].Intel,((x)=>x.Mixed&&x.Color===his))&&this.Coming1(Func.Burn,t)===0){return AiBrain.Use(o,t,q);}}}
let need=this.Hard?0.7:0.75;
for(let t of $it(o.Targets)){if(t!==this.me&&this.Ally(t)>=need&&this.Doomed(t)){return AiBrain.Use(o,t,q);}}
return null;
}
 Respond(q){
if(q.Options.length===0||this.Alone){return null;}
let sk=this.UseSkill(q);
if(sk!=null){return sk;}
let plays=$L.ToList($L.Where(q.Options,((o)=>o.Kind===OptKind.Play&&!this.NoNeed(o.Func)&&!(AiBrain.Twice(o.Func)&&$L.Any(this.v.Stack,((k)=>k.Seat===this.me&&k.Func===o.Func))))));
if(plays.length===0){return null;}
let has=((f)=>$L.FirstOrDefault(plays,((o)=>o.Func===f&&o.Skill===Skill.None)));
let tr=this.v.Transit;
let x;
if(this.lv===AiLevel.Easy){
let save=this.Burn(plays,q);
if(save!=null&&this.rng.Next(2)===0){return save;}
if((x=has(Func.Expose))!=null&&this.v.Stack.length>0&&this.rng.NextDouble()<0.3){
let top=this.v.Stack[this.v.Stack.length-1];
if($C.has(x.Targets,top.Id)&&this.Ally(top.Seat)<0.9&&this.Harm(top)>4){return AiBrain.Use(x,top.Id,q);}
}
if((x=has(Func.Intercept))!=null&&!q.AtMe&&tr!=null&&tr.Card!=null&&$L.All(this.v.Stack,((s)=>s.Func!==Func.Intercept))&&(this.Value$1(this.me,tr.Card)>=60&&this.Reach()<0.9&&this.rng.NextDouble()<0.6||this.Craves(tr.Card,0)&&this.Roll(0.3))){return AiBrain.Use(x,(-1),q);}
return null;
}
let b=this.Burn(plays,q);
if(b!=null){return b;}
if((x=has(Func.Expose))!=null&&this.v.Stack.length>0&&!(this.Neutral&&this.RoleOf(this.me)===Role.SteelK)){
let top=this.v.Stack[this.v.Stack.length-1];
if($C.has(x.Targets,top.Id)&&this.rng.NextDouble()<(this.Mad?1:this.Hard?0.95:0.7)&&this.Harm(top)>(this.Thrifty?15:4)){return AiBrain.Use(x,top.Id,q);}
}
if(tr==null){return null;}
let grab=(this.Seize(plays,q)??this.Chain(plays,q));
if(grab!=null){return grab;}
if(q.AtMe){
if((x=has(Func.Decode))!=null&&tr.Card==null&&!(this.Thrifty&&this.RoleOf(this.me)===Role.JiuJiu)&&this.rng.NextDouble()<(this.Hard?0.8:0.5)){return AiBrain.Use(x,(-1),q);}
if((x=has(Func.Transfer))!=null&&!this.v.Seats[this.me].Locked){
let val=((s)=>tr.Card!=null?this.Value$1(s,tr.Card):this.UnknownValue(s,tr.Trans));
let to=$L.First($L.OrderByDescending(x.Targets,val));
let keep=Math.max(val(this.me),tr.Card!=null?this.Expect$1(tr.Card):0);
if(val(to)-keep>(tr.Card!=null?5:12)){return AiBrain.Use(x,to,q);}
}
if((x=has(Func.Return))!=null&&tr.Card!=null&&tr.Trans!==Trans.Direct&&!this.WantsIt()){
let s=this.NextOf(this.me,tr.Dir),r=this.NextOf(this.me,-(tr.Dir));
let f=this.Takes$1(s,tr.Card,tr.Trans,s===tr.Sender)*this.Value$1(s,tr.Card);
let g=this.Takes$1(r,tr.Card,tr.Trans,r===tr.Sender)*this.Value$1(r,tr.Card);
if(g-f>5){return AiBrain.Use(x,(-1),q);}
}
return null;
}
if(tr.Card!=null&&(x=has(Func.Swap))!=null){
let old=this.Expect$1(tr.Card),now=this.Expect$1(this.CardOf(x));
if(old<(-20)&&now-old>20||this.Mad&&this.CardOf(x).Has(CardColor.Black)&&now>40&&now-old>40){return AiBrain.Use(x,(-1),q);}
}
if(this.Mad&&this.v.Turn===this.me&&tr.Card!=null&&tr.Card.Has(CardColor.Black)&&this.v.Stack.length===0&&(x=has(Func.Lock))!=null){
let prey=this.Coming;
if(prey>=0&&$C.has(x.Targets,prey)&&!this.v.Seats[prey].Locked&&!this.v.Seats[prey].Lured&&this.Num(prey,CardColor.Black)>=2&&this.Value$1(prey,tr.Card)>60){return AiBrain.Use(x,prey,q);}
}
if(this.v.Stack.length>0&&this.v.Stack[this.v.Stack.length-1].Func===Func.Intercept&&tr.Card==null){return null;}
if(tr.Card!=null){
let worst;
let foe=this.WorstTaker({get v(){return worst;},set v($){worst=$;}});
let c=tr.Card;
let team=Math.max(0,this.Expect());
if((x=has(Func.Intercept))!=null&&(this.WorthTaking(this.Value$1(this.me,c)-team,worst,c)||this.Craves(c,team))){return AiBrain.Use(x,(-1),q);}
if((x=has(Func.Lure))!=null&&foe>=0&&worst<(-25)&&$C.has(x.Targets,foe)&&this.Coming1(Func.Lure,foe)===0){return AiBrain.Use(x,foe,q);}
}
else {if(tr.Target===this.me&&(x=has(Func.Lure))!=null&&$C.has(x.Targets,this.me)&&this.Coming1(Func.Lure,this.me)===0&&this.Hard&&this.Num(this.me,CardColor.Black)>=2&&this.Ally(tr.Sender)<0.4&&this.Value(this.me,CardColor.Black)<0){return AiBrain.Use(x,this.me,q);}
else {if((x=has(Func.Intercept))!=null&&this.Num(this.me,CardColor.Black)<2&&this.Reach()<0.5&&(this.UnknownValue(this.me,tr.Trans)>25?this.Roll(this.Hard?0.5:0.25):this.UnknownValue(this.me,tr.Trans)>2&&this.Roll(this.Zeal?0.6:0.12))){return AiBrain.Use(x,(-1),q);}}}
return null;
}
 Reach(){
let tr=this.v.Transit;
if(tr==null||this.v.Seats[this.me].Lured||$L.Any(this.v.Stack,((s)=>s.Func===Func.Intercept||s.Func===Func.Lure&&s.Target===this.me))){return 0;}
if(tr.Bound>=0){return tr.Bound===this.me?1:0;}
if(tr.Trans===Trans.Direct){return tr.Target===this.me?1:0;}
let p=1;
let at=tr.At;
if(!tr.Passing&&at!==tr.Sender&&at!==this.me&&!this.v.Seats[at].Lured){p=1-(this.v.Seats[at].Locked?1:tr.Card!=null?this.Takes$1(at,tr.Card,tr.Trans,false):0.45);}
for(let i=0;i<this.v.Seats.length;i++){
at=this.NextOf(at,tr.Dir);
if(at===this.me){return p;}
if(at===tr.Sender){return 0;}
if(!this.v.Seats[at].Lured){p*=1-(this.v.Seats[at].Locked?1:tr.Card!=null?this.Takes$1(at,tr.Card,tr.Trans,false):0.45);}
}
return 0;
}
 roll=(-1);
 Roll(p){
if(this.roll<0){this.roll=this.rng.NextDouble();}
return this.roll<p;
}
 Craves(c,team){
let x=this.Value$1(this.me,c);
if(c.Has(CardColor.Black)||x<3.5||team>=5||this.Reach()>=0.5){return false;}
return this.Roll(x>=10?0.85:0.5);
}
 WorthTaking(gain,worst,c){
let r=this.Reach();
return gain>=60&&r<0.9||(gain-worst)*(1-r)>25&&c.Color!==CardColor.Black;
}
 WorstTaker(worst){
worst.v=0;
let foe=(-1);
let tr=this.v.Transit;
let c=tr.Card;
if(tr.Bound>=0){
if(tr.Bound!==this.me&&this.Value$1(tr.Bound,c)<0){
worst.v=this.Value$1(tr.Bound,c);
foe=tr.Bound;
}
return foe;
}
if(tr.Trans===Trans.Direct){
let t=tr.Target;
if(t<0||t===this.me||!this.v.Seats[t].Alive||this.v.Seats[t].Lured){return (-1);}
let d=this.Takes$1(t,c,tr.Trans,false)*(this.Value$1(t,c)-Math.min(0,this.Value$1(tr.Sender,c)));
if(d<worst.v){
worst.v=d;
foe=t;
}
return foe;
}
let left=1;
for(let i=0,s=tr.Passing||tr.At===tr.Sender?this.NextOf(tr.At,tr.Dir):tr.At;i<this.v.Seats.length&&s!==tr.Sender;i++,s=this.NextOf(s,tr.Dir)){
if(this.v.Seats[s].Lured){continue;}
if(s===this.me){
if(this.Value$1(this.me,c)>0){break;}
continue;
}
let p=this.Takes$1(s,c,tr.Trans,false),d=left*p*this.Value$1(s,c);
left*=1-p;
if(d<worst.v){
worst.v=d;
foe=s;
}
}
return foe;
}
 Expect(){
return this.v.Transit==null||this.v.Transit.Card==null?0:this.Expect$1(this.v.Transit.Card);
}
 Expect$1(c){
let tr=this.v.Transit;
let sum=0,left=1;
if(tr.Bound>=0){return this.Value$1(tr.Bound,c);}
if(tr.Trans===Trans.Direct){
if(tr.Target>=0&&!this.v.Seats[tr.Target].Lured){
left=1-this.Takes$1(tr.Target,c,tr.Trans,false);
sum=(1-left)*this.Value$1(tr.Target,c);
}
}
else {for(let s=tr.Passing?this.NextOf(tr.At,tr.Dir):tr.At,i=0;i<this.v.Seats.length;i++,s=this.NextOf(s,tr.Dir)){
if(s===tr.Sender){
if(i===0&&!tr.Passing){continue;}
break;
}
if(s===this.me||!this.v.Seats[s].Alive||this.v.Seats[s].Lured){continue;}
let p=this.Takes$1(s,c,tr.Trans,false);
sum+=left*p*this.Value$1(s,c);
left*=1-p;
}}
return sum+left*this.Value$1(tr.Sender,c);
}
 get Coming(){
let tr=this.v.Transit;
return tr==null?(-1):tr.Bound>=0?tr.Bound:tr.Trans===Trans.Direct?tr.Target:tr.Passing?this.NextOf(tr.At,tr.Dir):tr.At;
}
 NextOf(s,dir){
do {s=(s+dir+this.v.Seats.length)%this.v.Seats.length;} while(!this.v.Seats[s].Alive);
return s;
}
 Harm(k){
let foe=1-this.Ally(k.Seat);
{let hit;switch(k.Func){
case Func.Lock:
if(k.Target===this.me&&this.v.Seats[this.me].Armored){return 0;}
if(k.Target===this.me){return 6*foe*(1+this.Num(this.me,CardColor.Black));}
if(this.Zeal&&!this.AnyDead&&(this.RoleOf(this.me)===Role.Viper||this.RoleOf(this.me)===Role.XiaoBai)){return this.Num(k.Target,CardColor.Black)>=2?9:0;}
return this.Num(k.Target,CardColor.Black)>=2?9*foe*this.Ally(k.Target):0;
case Func.Burn:
return this.Num(k.Target,CardColor.Black)>=2?0.17*this.Value(k.Target,CardColor.Black)*foe:0;
case Func.Intercept:
if(this.v.Transit==null||this.v.Transit.Card==null){return Math.max(this.Num(k.Seat,CardColor.Red),this.Num(k.Seat,CardColor.Blue))>=2?9*foe:0;}
return Math.max(0,this.Expect())-this.Value$1(k.Seat,this.v.Transit.Card);
case Func.Chaos:
return this.Num(this.me,CardColor.Black)>=2&&this.Value(this.me,CardColor.Black)<0?10:0;
case Func.Gamble:
return -(this.Fresh(k.Target))*foe;
case Func.Reinforce:
return 2.2*foe*(this.Num(k.Seat,CardColor.Black)+1);
case Func.Transfer:
return this.v.Transit==null?0:-((this.v.Transit.Card!=null?this.Value$1(k.Target,this.v.Transit.Card):this.UnknownValue(k.Target,this.v.Transit.Trans)));
case Func.Swap:
return this.v.Transit==null||this.v.Transit.Card==null||k.Card==null?0:this.Expect$1(this.v.Transit.Card)-this.Expect$1(k.Card);
case Func.Probe:
return k.Target===this.me&&this.Hard?5*foe:0;
case Func.Expose:
hit=$L.FirstOrDefault(this.v.Stack,((s)=>s.Id===k.Target));
return hit==null?0:hit.Seat===this.me?6:6*this.Ally(hit.Seat)*foe;
default:
return 0;
}}
}
 Living(){
return $L.Where($L.Range(0,this.v.Seats.length),((s)=>s!==this.me&&this.v.Seats[s].Alive));
}
 get HasBlack(){
return $L.Any(this.v.Hand,((c)=>c.Has(CardColor.Black)));
}
 Threat(s){
return s===this.me?0:Math.max(-(this.Value(s,CardColor.Red)),-(this.Value(s,CardColor.Blue)));
}
 UseSkill(q){
let early=this.Ambition(q);
if(early!=null){return early;}
let tr=this.v.Transit;
let quiet=this.v.Stack.length===0;
for(let o of $it($L.Where(q.Options,((x)=>x.Kind===OptKind.Skill)))){
if(this.lv===AiLevel.Easy&&this.rng.NextDouble()<(o.Skill===Skill.TouLong?0.4:0.7)){continue;}
{let who,best,top,w,f,rich,grab,shady,man,spite,ex,now;switch(o.Skill){
case Skill.SuYi:
if(this.Coming===this.me||tr.Card==null&&this.rng.NextDouble()<0.3){return AiBrain.Use(o,(-1),q);}
break;
case Skill.HeMou:
who=$L.First($L.DefaultIfEmpty($L.OrderByDescending($L.Where(o.Targets,((t)=>!this.known.has(t))),((t)=>this.Threat(t)+this.rng.NextDouble())),(-1)));
if(who>=0&&quiet){return AiBrain.Use(o,who,q);}
break;
case Skill.FuJi:case Skill.JuJi:
best=(-1);
top=15;
for(let t of $it(o.Targets)){
let x=this.Threat(t);
if(x>top){
top=x;
best=t;
}
}
if(best>=0){return AiBrain.Use(o,best,q);}
break;
case Skill.AiQing:
if(this.Num(this.me,CardColor.Black)>=2&&this.Value(this.me,CardColor.Black)<0||$L.Any(this.Living(),((s)=>this.Num(s,CardColor.Black)>=2&&this.Ally(s)>0.9))){return AiBrain.Use(o,(-1),q);}
break;
case Skill.ShouMai:
if(this.v.Turn===this.me&&!this.v.Sent&&this.v.Hand.length<5){break;}
for(let t of $it(o.Targets)){if($L.Any(this.v.Seats[t].Intel,((c)=>this.Value$1(this.me,c)>=60))||this.Threat(t)>40){return AiBrain.Use(o,t,q);}}
break;
case Skill.ShengDong:
if(tr==null||tr.Card==null){break;}
;
f=this.WorstTaker({get v(){return w;},set v($){w=$;}});
if(f>=0&&w<(-25)&&$C.has(o.Targets,f)&&this.Coming1(Func.Lure,f)===0){return AiBrain.Use(o,f,q);}
break;
case Skill.XueRan:
if(this.HasBlack){for(let t of $it(o.Targets)){if(this.Num(t,CardColor.Black)>=2&&this.Value(t,CardColor.Black)>15){return AiBrain.Use(o,t,q);}}}
break;
case Skill.JieShang:
if(tr==null||this.NoNeed(Func.Intercept)||$L.Any(this.v.Stack,((s)=>s.Func===Func.Intercept))||this.Reach()>0.9){break;}
if(tr.Card!=null){
let wt;
this.WorstTaker({get v(){return wt;},set v($){wt=$;}});
if(this.Value$1(this.me,tr.Card)>=60||tr.Card.Color!==CardColor.Black&&wt<(-25)){return AiBrain.Use(o,(-1),q);}
}
else {if(this.Num(this.me,CardColor.Black)<2&&this.UnknownValue(this.me,tr.Trans)>25&&this.rng.NextDouble()<0.4){return AiBrain.Use(o,(-1),q);}}
break;
case Skill.XianJi:
if(!quiet){break;}
rich=$L.First($L.OrderByDescending(o.Targets,((t)=>this.v.Seats[t].HandCount-4*this.Ally(t))));
if(this.v.Seats[rich].HandCount>=2){return AiBrain.Use(o,rich,q);}
break;
case Skill.JingJue:
if(!quiet&&$C.has(o.Targets,this.v.Stack[this.v.Stack.length-1].Id)&&this.Harm(this.v.Stack[this.v.Stack.length-1])>4){return AiBrain.Use(o,this.v.Stack[this.v.Stack.length-1].Id,q);}
break;
case Skill.XiSheng:
if(this.Value(this.me,CardColor.Black)>0){return AiBrain.Use(o,(-1),q);}
break;
case Skill.JiaMi:
if(tr==null){break;}
if(quiet){
if(tr.Card!=null&&tr.At===this.me&&this.Expect$1(tr.Card)>25){return AiBrain.Use(o,(-1),q);}
break;
}
grab=this.v.Stack[this.v.Stack.length-1];
if(grab.Skill===Skill.None&&(grab.Func===Func.Intercept||grab.Func===Func.Swap||grab.Func===Func.Transfer)&&this.Harm(grab)>8){return AiBrain.Use(o,(-1),q);}
break;
case Skill.TanPai:
shady=$L.First($L.DefaultIfEmpty($L.OrderByDescending($L.Where(o.Targets,((t)=>!this.known.has(t)&&this.Threat(t)>15)),$m(this,"Threat")),(-1)));
if(shady>=0){return AiBrain.Use(o,shady,q);}
break;
case Skill.TangLang:
if(tr==null||tr.Card==null||!quiet){break;}
for(let t of $it($L.OrderByDescending($L.Where(o.Targets,((x)=>x!==this.me&&x!==tr.Sender&&(tr.Trans!==Trans.Direct||x===tr.Target))),((x)=>this.Value$1(x,tr.Card))))){
if(this.Value$1(t,tr.Card)>=25&&this.Takes$1(t,tr.Card,tr.Trans,false)<0.8){return AiBrain.Use(o,t,q);}
break;
}
break;
case Skill.DianShe:
if($C.has(o.Targets,this.me)&&this.Num(this.me,CardColor.Black)>=2&&this.Value(this.me,CardColor.Black)<0){return AiBrain.Use(o,this.me,q);}
for(let t of $it(o.Targets)){if(t!==this.me&&(this.Threat(t)>40||this.Ally(t)>0.9&&this.Num(t,CardColor.Black)>=2)){return AiBrain.Use(o,t,q);}}
break;
case Skill.ChouHen:
man=$L.First($L.OrderByDescending(o.Targets,((t)=>this.Value(t,CardColor.Black))));
spite=this.Value(man,CardColor.Black);
if(spite>25||this.Num(this.me,CardColor.Black)>=2&&spite>0||this.v.Hand.length<=2&&spite>1){return AiBrain.Use(o,man,q);}
break;
case Skill.ChuMai:
if($L.Count(this.v.Seats[this.me].Intel,((c)=>c.Color!==CardColor.Black&&this.Value$1(this.me,c)<5))<2){break;}
for(let t of $it(o.Targets)){if($L.Any(this.v.Seats[t].Intel,((c)=>this.Value$1(this.me,c)>=60))||this.Threat(t)>40){return AiBrain.Use(o,t,q);}}
break;
case Skill.LengXue:case Skill.TianYi:
if(this.v.Turn!==this.me||this.v.Sent||this.v.Hand.length<2){break;}
if(o.Skill===Skill.TianYi&&!$L.Any(q.Options,((x)=>x.Kind===OptKind.Play&&x.Func===Func.Lock))){break;}
if($L.Any(q.Options,((x)=>x.Kind===OptKind.Send&&$L.Any(this.Living(),((t)=>(x.Targets==null||$C.has(x.Targets,t))&&this.SendValue$1(x,t,t)>=(o.Skill===Skill.LengXue&&!$L.Any(q.Options,((y)=>y.Kind===OptKind.Play&&y.Func===Func.Lock))?5:20)))))){return AiBrain.Use(o,(-1),q);}
break;
case Skill.GuiJi:
if(this.Neutral&&this.v.Hand.length>=8){return AiBrain.Use(o,(-1),q);}
break;
case Skill.HeJin:
if(!this.Doomed(this.me)||$L.Any(q.Options,((x)=>x.Kind===OptKind.Play&&x.Func===Func.Burn&&$C.has(x.Targets,this.me)))){break;}
if(this.Deadly(q)){return AiBrain.Use(o,(-1),q);}
break;
case Skill.FanJi:
if(quiet){break;}
ex=this.v.Stack[this.v.Stack.length-1];
if($C.has(o.Targets,ex.Id)&&(this.Neutral||this.Harm(ex)>2)){return AiBrain.Use(o,ex.Id,q);}
break;
case Skill.JiZhi:
if(o.Func===Func.Burn&&$C.has(o.Targets,this.me)&&this.Num(this.me,CardColor.Black)>=2){return AiBrain.Use(o,this.me,q);}
if(o.Func===Func.Expose&&!quiet){
let hot=this.v.Stack[this.v.Stack.length-1];
if($C.has(o.Targets,hot.Id)&&this.Harm(hot)>8){return AiBrain.Use(o,hot.Id,q);}
}
if(o.Func===Func.Intercept&&quiet&&tr!=null&&tr.Card!=null&&this.Value$1(this.me,tr.Card)>=60&&this.Reach()<0.9){return AiBrain.Use(o,(-1),q);}
break;
case Skill.JieLu:
if(tr.Card==null&&quiet&&this.v.Hand.length>1&&(this.Coming===this.me?this.Hard||this.rng.NextDouble()<0.6:this.rng.NextDouble()<0.15)){return AiBrain.Use(o,(-1),q);}
break;
case Skill.TouLong:
if(!quiet||!q.AtMe||!this.v.Seats[this.me].Locked&&tr.Sender!==this.me){break;}
now=tr.Card!=null?this.Value$1(this.me,tr.Card):this.UnknownValue(this.me,tr.Trans);
if(this.Fresh(this.me)-now>0.3){return AiBrain.Use(o,(-1),q);}
break;
}}
}
return null;
}
 Deadly(q){
let tr=this.v.Transit;
if(q.Kind===AskKind.Main){return !this.v.Sent&&this.v.Hand.length>0&&$L.All(this.v.Hand,((c)=>c.Has(CardColor.Black)));}
if($L.Any(this.v.Stack,((k)=>k.Target===this.me&&this.Stands(k)&&(k.Skill===Skill.ChouHen||k.Skill===Skill.XueRan||k.Func===Func.Gamble||k.Func===Func.Transfer&&(tr==null||tr.Card==null||tr.Card.Has(CardColor.Black)))))){return true;}
if(tr==null||tr.Card!=null&&!tr.Card.Has(CardColor.Black)||this.v.Seats[this.me].Lured||this.Coming1(Func.Lure,this.me)>0){return false;}
let must=this.v.Seats[this.me].Locked||tr.Bound===this.me||this.Coming1(Func.Lock,this.me)>0;
if(this.Coming===this.me){return must;}
return this.v.Stack.length===0&&tr.At===this.me&&tr.Sender===this.me&&!tr.Passing;
}
 WantsSkill(q){
if(this.lv===AiLevel.Easy&&this.rng.NextDouble()<0.25){return false;}
let a=q.About;
{let st,c;switch(q.Skill){
case Skill.ChengFu:
st=$L.LastOrDefault(this.v.Stack,((s)=>s.Func===Func.Probe));
c=st!=null?st.Card:$L.LastOrDefault([...this.probes.values()]);
return c!=null&&c.ProbeEffect===ProbeEffect.Draw;
case Skill.JiuMei:
return this.Neutral||a>=0&&this.Ally(a)>0.5;
case Skill.JiZhong:
return a<0||this.Ally(a)<0.9;
case Skill.HeMou:
return this.Num(this.me,CardColor.Black)===0&&a>=0&&this.Ally(a)>0.7;
case Skill.None:
if(a>=0){return this.WantsToJoin();}
return true;
case Skill.DuoDuo:
return a>=0&&this.Value(a,CardColor.Black)>0.5;
case Skill.YanXing:
return a>=0&&this.Ally(a)<0.5;
case Skill.NiZhuan:
return a>=0&&$L.Any(this.v.Seats[a].Intel,((x)=>x.Color!==CardColor.Black&&this.Value$1(this.me,x)-this.Value$1(a,x)>=25));
case Skill.XiJie:
return $L.Any(this.v.Hand,((x)=>this.Value$1(this.me,x)>=2));
case Skill.XiaoLi:case Skill.LianJi:
return a>=0&&this.Value(a,CardColor.Black)>0.5&&this.v.Hand.length>1;
case Skill.ZaiHou:case Skill.BenSe:
return $L.Any(this.Living(),((s)=>this.Value(s,CardColor.Black)>0.5));
case Skill.TouTian:
return a>=0&&$L.Any(this.v.Seats[a].Intel,((x)=>this.Loot(a,x)>0));
case Skill.LinWei:
return this.Bold?this.WantsIdentity(a):this.Neutral;
case Skill.FuDi:
if(this.v.Seats[this.me].RoleUp){return this.Num(this.me,CardColor.Black)<2&&$L.Any(this.v.Hand,((x)=>this.BestPlace(x)>=6));}
return $L.Any(this.v.Hand,((x)=>this.BestPlace(x)>=2));
default:
return true;
}}
}
 WantsToJoin(){
if(this.lv===AiLevel.Easy){return this.rng.Next(2)===0;}
let r=this.RoleOf(this.me);
let b=this.Num(this.me,CardColor.Black);
if(AiBrain.Collects(r,CardColor.Red)||AiBrain.Collects(r,CardColor.Blue)){return AiBrain.Need(r)-this.Progress(this.me,r)>1;}
if(r===Role.JiuJiu){return this.v.Hand.length<7;}
if(r===Role.SteelK){return $L.Count(this.v.Hand,((c)=>c.Func===Func.Expose))<3;}
if(r===Role.LaoJin||r===Role.Beret){return Math.min(3,$L.Count(this.v.Hand,((c)=>c.Color===CardColor.Red)))+Math.min(3,$L.Count(this.v.Hand,((c)=>c.Color===CardColor.Blue)))<5;}
if(r===Role.FuPing||r===Role.LaoGui){return b===0;}
if(r===Role.HuangQue||r===Role.DaoFeng||r===Role.XiaoMaGe||r===Role.Killer){return !$L.Any(this.Living(),((s)=>this.Num(s,CardColor.Black)>=2));}
return true;
}
 BestLock(t,to){
to.v=t.length>0?t[0]:(-1);
let plain=(-Infinity),best=(-Infinity);
for(let c of $it(this.v.Hand)){
for(let s of $it(c.Trans===Trans.Direct?t:[(-1)])){plain=Math.max(plain,this.SendValue(c,s,(-1)));}
for(let s of $it(t)){
let x=this.SendValue(c,s,s);
if(x>best){
best=x;
to.v=s;
}
}
}
return this.v.Hand.length===0?0:best-plain;
}
 Loot(s,c){
return -(this.Value$1(s,c))+(this.Neutral&&this.RoleOf(this.me)===Role.Beret&&c.Color!==CardColor.Black&&$L.Count(this.v.Hand,((x)=>x.Color===c.Color))<3?6:0);
}
 SkillTarget(t,s){
if(this.lv!==AiLevel.Easy&&s===Skill.LiangJian){
let to;
this.BestLock(t,{get v(){return to;},set v($){to=$;}});
return to;
}
if(this.lv===AiLevel.Easy){
this.placing=null;
return t[this.rng.Next(t.length)];
}
{let col;switch(s){
case Skill.ShiXue:case Skill.LianDong:
return $L.First($L.OrderByDescending(t,((x)=>this.Ally(x)-0.01*this.v.Seats[x].HandCount)));
case Skill.FengDu:
return t[this.rng.Next(t.length)];
case Skill.BuShu:case Skill.YinMou:case Skill.YangMou:
return $L.First($L.OrderByDescending(t,((x)=>1-this.Ally(x)+0.05*this.v.Seats[x].HandCount)));
case Skill.FuDi:case Skill.HouZhuo:
if(s===Skill.HouZhuo&&this.placing==null){return $L.First($L.OrderByDescending(t,((x)=>this.v.Seats[x].HandCount)));}
col=(this.placing??$init(new Card(),$o1=>{$o1.Color=CardColor.Black;}));
this.placing=null;
return $L.First($L.OrderByDescending(t,((x)=>this.Value$1(x,col))));
case Skill.YiZhi:
return $L.First($L.OrderByDescending(t,((x)=>this.Value(x,CardColor.Black)*0.4+this.Value(x,CardColor.Red)*0.3+this.Value(x,CardColor.Blue)*0.3)));
default:
return $L.First($L.OrderByDescending(t,((x)=>this.Value(x,CardColor.Black))));
}}
}
 placing=null;
 BestPlace(c){
return $L.Max($L.Where($L.Range(0,this.v.Seats.length),((s)=>this.v.Seats[s].Alive)),((s)=>this.Value$1(s,c)));
}
 SkillChoice(q){
if(q.Skill===Skill.LiangJian){
let lt;
return q.Options.length===3&&this.BestLock($L.ToList(this.Living()),{get v(){return lt;},set v($){lt=$;}})>1?1:0;
}
if(q.Skill===Skill.SouQu&&q.Cards!=null&&q.Cards.length>0){return this.Value$1(this.me,q.Cards[0])>=1?1:0;}
if(q.Skill===Skill.None&&this.v.Transit!=null){
let g=this.Guess(this.v.Transit.Trans);
let p=[g[0]+g[3],g[1]+g[4],g[2]+g[3]+g[4]];
return this.lv===AiLevel.Easy?this.rng.Next(3):$L.First($L.OrderByDescending($L.Range(0,3),((i)=>p[i])));
}
return 0;
}
 SkillPick(q){
if(q.Max===0){return [];}
let all=$L.ToList($L.Range(0,q.Options.length));
let worth=((i)=>this.Value$1(q.Options[i].Owner,q.Cards[i]));
if(q.Skill===Skill.HouZhuo||q.Skill===Skill.FuDi&&$L.Any(q.Cards,((c)=>c.Color!==CardColor.Black))){
let b=$L.First($L.OrderByDescending(all,((i)=>this.BestPlace(q.Cards[i]))));
this.placing=q.Cards[b];
return [b];
}
if(this.lv===AiLevel.Easy){return $L.ToList($L.Take($L.OrderBy(all,((i)=>this.rng.Next())),q.Min));}
{let help,bad;switch(q.Skill){
case Skill.AiQing:
help=$L.ToList($L.Take($L.OrderBy($L.Where(all,((i)=>worth(i)<0)),worth),q.Max));
return help.length>0?help:$L.ToList($L.Take($L.OrderBy(all,worth),q.Min));
case Skill.DianShe:
return $L.ToList($L.Take($L.OrderBy(all,worth),1));
case Skill.JiZhi:
return $L.ToList($L.Take($L.OrderBy(all,((i)=>this.Value$1(this.me,q.Cards[i]))),1));
case Skill.GuiJi:
return $L.ToList($L.Take($L.OrderBy(all,((i)=>this.Value$1(this.me,q.Cards[i]))),1));
case Skill.XiJie:case Skill.MouLiMou:case Skill.ZaoBi:
return $L.ToList($L.Take($L.OrderByDescending(all,((i)=>this.Value$1(this.me,q.Cards[i]))),1));
case Skill.SouQu:
return $L.ToList($L.Take($L.OrderByDescending(all,((i)=>{
let x=this.Value$1(this.me,q.Cards[i]);
return x>=1?5+x:this.Keep(q.Cards[i]);
})),1));
case Skill.YiZhi:
return $L.ToList($L.Take($L.OrderByDescending(all,((i)=>q.Cards[i].Has(CardColor.Black)?1:0)),q.Max));
case Skill.DuoDuo:
return $L.ToList($L.Take($L.OrderBy(all,((i)=>this.Keep(q.Cards[i]))),q.Max));
case Skill.ChuMai:
if(q.Min===2){return $L.ToList($L.Take($L.OrderBy(all,((i)=>this.Value$1(this.me,q.Cards[i]))),2));}
return $L.ToList($L.Take($L.OrderByDescending(all,((i)=>this.Value$1(this.me,q.Cards[i])-worth(i))),1));
case Skill.None:case Skill.JiZhong:
return $L.ToList($L.Take($L.OrderBy(all,worth),1));
case Skill.FuJi:
return $L.ToList($L.Take($L.OrderBy(all,worth),1));
case Skill.JuJi:
if(this.Zeal&&this.Num(q.Options[0].Owner,CardColor.Black)>=2){
let clean=$L.ToList($L.Take($L.Where(all,((i)=>!q.Cards[i].Has(CardColor.Black))),q.Max));
if(clean.length>0){return clean;}
}
bad=$L.ToList($L.Take($L.OrderBy($L.Where(all,((i)=>worth(i)<0)),worth),q.Max));
return bad.length>0?bad:$L.ToList($L.Take(all,q.Min));
case Skill.TouTian:
return $L.ToList($L.Take($L.OrderByDescending(all,((i)=>this.Loot(q.Options[i].Owner,q.Cards[i]))),1));
case Skill.NiZhuan:
return $L.ToList($L.Take($L.OrderByDescending(all,((i)=>this.Value$1(this.me,q.Cards[i])-worth(i))),1));
case Skill.ShouMai:
if(q.Max===1){return $L.ToList($L.Take($L.OrderByDescending(all,((i)=>this.Value$1(this.me,q.Cards[i])-worth(i))),1));}
return $L.ToList($L.Take($L.OrderBy(all,((i)=>this.Keep(q.Cards[i]))),q.Min));
case Skill.XueRan:case Skill.ZaiHou:
return $L.ToList($L.Take($L.OrderBy(all,((i)=>this.Keep(q.Cards[i]))),q.Max));
default:
return $L.ToList($L.Take($L.OrderBy(all,((i)=>this.Keep(q.Cards[i])+this.rng.NextDouble()*0.2)),q.Min));
}}
}
 static NoView=-99999;
 static Finish=60;
 get Bold(){
return this.Mad;
}
 get Zeal(){
return this.Bold&&this.Neutral;
}
 Boomerang(c){
return this.Value$1(this.me,c)-2.5;
}
 CanBoomerang(c){
return this.Bold&&c.Trans===Trans.Direct&&!c.Has(CardColor.Black)&&this.Value$1(this.me,c)>=12&&$L.Any(this.v.Hand,((x)=>x.Func===Func.Lure&&x.Id!==c.Id));
}
 Ambition(q){
if(!this.Bold){return null;}
let tr=this.v.Transit;
let quiet=this.v.Stack.length===0,fresh=!this.Spent(Roles.Limit(this.RoleOf(this.me)));
let want=Math.max(this.Value(this.me,CardColor.Red),this.Value(this.me,CardColor.Blue));
for(let o of $it($L.Where(q.Options,((x)=>x.Kind===OptKind.Skill)))){{let n,best,top;switch(o.Skill){
case Skill.JieShang:
if(tr==null||!quiet||!fresh||want<12||this.Num(this.me,CardColor.Black)>=2||this.NoNeed(Func.Intercept)){break;}
if(tr.Card!=null?!tr.Card.Has(CardColor.Black):this.UnknownValue(this.me,tr.Trans)>0){return AiBrain.Use(o,(-1),q);}
break;
case Skill.TouLong:
if(quiet&&q.AtMe&&fresh&&want>=12&&(tr.Card!=null?this.Value$1(this.me,tr.Card):this.UnknownValue(this.me,tr.Trans))<want-4){return AiBrain.Use(o,(-1),q);}
break;
case Skill.JuJi:
if(!this.Neutral||this.RoleOf(this.me)!==Role.ShanLing){break;}
for(let t of $it(o.Targets)){
let c=$L.Count(this.v.Seats[t].Intel,((x)=>x.Color!==CardColor.Black&&!x.Mixed));
if(this.Num(t,CardColor.Black)>=2&&c>0&&c<=3&&c===this.Wealth(t)&&$L.Any(this.v.Hand,((x)=>x.Has(CardColor.Black)))){return AiBrain.Use(o,t,q);}
}
break;
case Skill.XueRan:
n=$L.Count(this.v.Hand,((x)=>x.Has(CardColor.Black)))-(this.v.Turn===this.me&&!this.v.Sent&&$L.All(this.v.Hand,((x)=>x.Has(CardColor.Black)))?1:0);
best=(-1);
top=20;
for(let t of $it(o.Targets)){if(this.Num(t,CardColor.Black)<2&&this.Num(t,CardColor.Black)+Math.min(3,n)>=3){
this.assume=t;
let x=this.Value(t,CardColor.Black);
this.assume=(-1);
if(x>top){
top=x;
best=t;
}
}}
if(best>=0){return AiBrain.Use(o,best,q);}
break;
}}}
return null;
}
 get Thrifty(){
if(!this.Zeal){return false;}
let r=this.RoleOf(this.me);
return r===Role.JiuJiu&&this.v.Hand.length>=5||(r===Role.LaoJin||r===Role.Beret)&&this.v.Hand.length<=7&&this.v.Hand.length>=4;
}
 assume=(-1);
 Spent(s){
let l=this.v.Seats[this.me].Spent;
return l!=null&&$C.has(l,s);
}
 Chain(plays,q){
if(!this.Bold||this.RoleOf(this.me)!==Role.QiBai||this.v.Stack.length>0||this.v.DeckCount+this.v.DiscardCount<3){return null;}
let tr=this.v.Transit;
if(this.v.Turn===this.me&&!this.v.Sent&&tr==null&&this.v.Hand.length<2){return null;}
let o=$L.FirstOrDefault($L.OrderBy($L.Where(plays,((x)=>x.Func===Func.Lock)),((x)=>x.Skill===Skill.None?0:1)),((x)=>x.Skill===Skill.None||this.v.Turn===this.me));
if(o==null){return null;}
let f=((s)=>tr==null?this.Value(s,CardColor.Black):tr.Card!=null?this.Value$1(s,tr.Card):this.UnknownValue(s,tr.Trans));
let t=$L.First($L.OrderByDescending(o.Targets,f));
return f(t)>(-3)?AiBrain.Use(o,t,q):null;
}
 Seize(plays,q){
let tr=this.v.Transit;
if(!this.Bold||tr==null||this.v.Stack.length>0){return null;}
let x;
if(tr.Sender===this.me&&tr.Trans===Trans.Direct&&tr.Target>=0&&tr.Card!=null&&!this.v.Seats[tr.Target].Lured&&(x=$L.FirstOrDefault(plays,((o)=>o.Func===Func.Lure&&o.Skill===Skill.None&&$C.has(o.Targets,tr.Target))))!=null&&this.Value$1(this.me,tr.Card)>=12&&this.Value$1(this.me,tr.Card)>this.Value$1(tr.Target,tr.Card)+4){return AiBrain.Use(x,tr.Target,q);}
if(this.Coming!==this.me||this.v.Seats[this.me].Lured){return null;}
let now=Math.max(tr.Card!=null?this.Value$1(this.me,tr.Card):this.UnknownValue(this.me,tr.Trans),this.v.Seats[this.me].Locked||tr.Bound===this.me?(-200):0);
x=$L.FirstOrDefault($L.OrderByDescending($L.Where(plays,((o)=>o.Func===Func.Swap&&o.Skill===Skill.None)),((o)=>this.Value$1(this.me,this.CardOf(o)))));
return x!=null&&this.Value$1(this.me,this.CardOf(x))>=12&&this.Value$1(this.me,this.CardOf(x))-now>8?AiBrain.Use(x,(-1),q):null;
}
 Camp(f,dead){
let top=0;
for(let s=0;s<this.v.Seats.length;s++){if(s!==dead&&this.v.Seats[s].Alive){
let n=Math.min(3,this.Num(s,AiBrain.Hue(f)));
top=Math.max(top,(s===this.me?1:this.Prob(s,f))*(n===3?20:n===2?6:n===1?1.5:0));
}}
return top+0.8*this.Left(f);
}
 static Hue(f){
return f===0?CardColor.Red:CardColor.Blue;
}
 Fell(f){
return $L.Any(this.v.Seats,((x)=>x.Killed&&x.Identity===f));
}
 Left(f){
return this.Members(f)-$L.Count(this.v.Seats,((x)=>!x.Alive&&x.Identity===f));
}
 Wealth(s){
return this.Num(s,CardColor.Red)+this.Num(s,CardColor.Blue);
}
 Hoarded(c){
let f=c===CardColor.Red?0:1,n=this.Num(this.me,c);
if(n>=3||this.Left(f)<=0){return 0;}
return AiBrain.Stock[n]*(this.Num(this.me,AiBrain.Hue(1-f))>n?0.6:1);
}
 Strike(s,k){
let L=this.Prob(s,Faction.Lurker),U=this.Prob(s,Faction.Bureau),h=AiBrain.Hurt[k];
let kill=k===2;
{let fit,now,a,b,need,w;switch(this.RoleOf(this.me)){
case Role.Perfume:
fit=L*Math.min(3,this.Num(this.me,CardColor.Red))+U*Math.min(3,this.Num(this.me,CardColor.Blue));now=(this.Num(this.me,CardColor.Red)>=3?L:0)+(this.Num(this.me,CardColor.Blue)>=3?U:0);
return h*(0.7*(L+U)+0.4*fit)+(kill?60*now:0);
case Role.HuangQue:case Role.DaoFeng:case Role.XiaoMaGe:
a=this.Fell(Faction.Lurker);b=this.Fell(Faction.Bureau);
need=(a?0:L)+(b?0:U);
return h*(0.5+1.5*need)+(kill&&(a||b)?60*need:0);
case Role.Killer:
return h*1.2+(kill&&this.AnyDead?60:0);
case Role.ShanLing:
return this.Wealth(s)>0?0.2*h:h*1.2+(kill?60:0);
case Role.BlackRose:
return this.Wealth(s)>=3?1.9*h+(kill?60:0):!kill&&this.Wealth(s)===2?0.5*h:(-0.1)*h;
case Role.XiaoBai:
if(!this.AnyDead){return (-0.8)*h;}
w=0;
for(let f=0;f<2;f++){w+=(f===0?L:U)*(this.Left(f)<=1?2:this.Left(f)<this.Left(1-f)?1.2:0.4);}
return h*(0.1+w)+(kill?60*((this.Left(0)===1?L:0)+(this.Left(1)===1?U:0)):0);
case Role.JiuJiu:
return 0.65*h+1.5;
default:
return (-99999);
}}
}
 Embrace(b){
let r=this.RoleOf(this.me);
if(r===Role.XiaoBai&&!this.AnyDead||r===Role.FuPing&&this.AnyDead){return AiBrain.Quest[Math.min(2,b)];}
if(b<2&&r===Role.FuPing){return b===0?2:1;}
return (-99999);
}
 Precious(c){
if(!this.Zeal){return 0;}
let r=this.RoleOf(this.me);
if(r===Role.LaoGui&&c.Color===CardColor.Red&&$L.Count(this.v.Hand,((x)=>x.Color===CardColor.Red))<=3){return 5;}
if((r===Role.LaoJin||r===Role.Beret)&&c.Color!==CardColor.Black&&$L.Count(this.v.Hand,((x)=>x.Color===c.Color))<=3){return 8;}
if(r===Role.SteelK&&c.Func===Func.Expose){return 12;}
return 0;
}
 get Curious(){
return this.Bold&&this.RoleOf(this.me)===Role.Perfume;
}
 WantsIdentity(dead){
if(!this.Thinks||dead<0){return this.Neutral;}
if(this.Neutral){return !(this.known.has(dead)&&this.Prob(dead,Faction.Bystander)>0.5);}
let mine=this.v.Identity,other=1-mine;
let p=this.Prob(dead,other);
if(this.Num(this.me,AiBrain.Hue(other))>=3&&p>0.8){return true;}
return p>0.6&&this.Camp(other,dead)>this.Camp(mine,dead)+0.5;
}
 constructor(seat,level,r){this.me=seat;
this.lv=level;
this.rng=r;
this.sly=this.lv===AiLevel.Hard&&r.NextDouble()<0.5;}
}
$lazy(AiBrain,{
 Win:()=>[2,7,100],
 Hurt:()=>[1.5,6,70],
 MyWin:()=>[4,14,100],
 Calm:()=>[1.6,8,105],
 Wary:()=>[2.25,20,105],
 Tints:()=>$L.ToArray($L.Select($L.Range(0,5),((i)=>$init(new Card(),$o1=>{$o1.Color=(i%3);$o1.Mixed=i>2;})))),
 Quest:()=>[7,22,100],
 Stock:()=>[5,15,40]});
const CardColor=$enum({Red:0,Blue:1,Black:2});
const Trans=$enum({Cipher:0,Direct:1,Text:2});
const Faction=$enum({Lurker:0,Bureau:1,Bystander:2,None:3});
const Func=$enum({Lock:0,Lure:1,Intercept:2,Return:3,Decode:4,Burn:5,Expose:6,Probe:7,Chaos:8,None:9,Gamble:10,Weigh:11,Reinforce:12,Swap:13,Transfer:14,Doc:15});
const ProbeEffect=$enum({Discard:0,Draw:1});
class Card{
 Id=0;
 Func=0;
 Color=0;
 Mixed=false;
 Has(c){
return this.Color===c||this.Mixed&&c===CardColor.Black;
}
 static Tint(c){
return c.Color+(c.Mixed?3:0);
}
 Trans=0;
 ProbeFaction=0;
 ProbeEffect=0;
 ProbeText=null;
}
class Names{
 static Of(c){
return c===CardColor.Red?"紅":c===CardColor.Blue?"藍":"黑";
}
 static Intel(c){
return c===CardColor.Red?"紅色情報":c===CardColor.Blue?"藍色情報":"黑色假情報";
}
 static Of$1(c){
return $s(Names.Of(c.Color))+$s((c.Mixed?"黑":""));
}
 static Intel$1(c){
return c.Mixed?$s(Names.Of$1(c))+"混色情報":Names.Intel(c.Color);
}
 static Of$2(t){
return t===Trans.Cipher?"密電":t===Trans.Direct?"直達":"文本";
}
 static Of$3(f){
return f===Faction.Lurker?"潛伏":f===Faction.Bureau?"軍情":f===Faction.Bystander?"醬油":"身份已移除";
}
 static Of$4(f){
switch(f){
case Func.Lock:
return "鎖定";
case Func.Lure:
return "調虎離山";
case Func.Intercept:
return "截獲";
case Func.Return:
return "退回";
case Func.Decode:
return "破譯";
case Func.Burn:
return "燒毀";
case Func.Expose:
return "識破";
case Func.Probe:
return "試探";
case Func.Chaos:
return "真偽莫辨";
case Func.Gamble:
return "博弈";
case Func.Weigh:
return "權衡";
case Func.Reinforce:
return "增援";
case Func.Swap:
return "調包";
case Func.Transfer:
return "轉移";
case Func.Doc:
return "公開文件";
default:
return "";
}
}
 static Of$5(s){
let n=["","就計","城府","遺志","先機","後著","合謀","狙擊","血染玫瑰","截上截","計中計","棄卒保帥","釜底抽薪","速譯","洞悉","潛藏伏擊","黃雀在後","警覺","掩護","隔牆有耳","偷龍轉鳳","連擊","預謀","英雄","救美","敏銳","聯動","風度","亮劍","嗜血","精明","愛情","拷問","搜取","英雄本色","陰謀","陽謀","換日","偷天","收買","聲東擊西","彈藥無限","笑裡藏刀","運籌帷幄","揭露","真相","攻守兼備","臨危受命","犧牲","攤牌","點射","謀裡謀","天衣無縫","螳螂捕蟬","反擊","加密","黑色之吻","部屬","殺意","咄咄逼人","逆轉","情敵","殺身成仁","變裝","嚴刑","詭計","出賣","冷血","急中生智","鑿壁偷光","細節","合金裝備","仇恨"];
return n[s];
}
 static Of$6(r){
return r===Role.None?"":Roles.Get(r).Name;
}
 static Describe(c){
switch(c.Func){
case Func.Lock:
return "自己的出牌階段或情報傳遞途中使用。指定一人，本回合情報傳到他時必須接收。";
case Func.Lure:
return "情報傳遞途中使用。指定另一人，本次傳遞他不能接收情報。對傳出者和被鎖定的人無效。";
case Func.Intercept:
return "他人回合的情報傳遞途中使用。情報改傳到自己面前；可以不收，情報會回到原本的路線。";
case Func.Return:
return "情報傳到自己時使用。改以反方向傳遞。";
case Func.Decode:
return "情報傳到自己時使用。先猜顏色再看內容；猜中可以公開情報並抽 1 張牌。看完仍可拒收。";
case Func.Burn:
return "可回應的任意時機使用。燒毀一人面前的 1 張黑色假情報（不能燒純紅色、純藍色）。";
case Func.Expose:
return "有人使用卡牌時使用。使那張牌無效。";
case Func.Probe:
return "猜測："+$s(Names.Of$3(c.ProbeFaction))+"\n猜中："+$s((c.ProbeEffect===ProbeEffect.Discard?"棄 1 張手牌":"抽 1 張牌"))+"\n沒中：「"+$s(c.ProbeText)+"」";
case Func.Gamble:
return "自己的出牌階段使用。把牌庫頂的 1 張牌直接變成一人的情報。";
case Func.Weigh:
return "自己的出牌階段使用。棄掉全部手牌，再抽相同張數。";
case Func.Reinforce:
return "自己的出牌階段使用。抽「自己面前的黑色情報數＋1」張牌。";
case Func.Swap:
return "情報傳遞途中使用。用這張牌換掉傳遞中的情報，原本的情報進棄牌堆。換上的牌面朝上，傳遞方式不變。";
case Func.Transfer:
return "情報傳到自己時使用。把情報推給另一人，他必須接收。被鎖定時不能使用。";
case Func.Doc:
return "只能當作情報。收下的人是"+$s((c.Color===CardColor.Red?"軍情或醬油":c.Color===CardColor.Blue?"潛伏或醬油":"潛伏或軍情"))+"時，抽 1 張牌。";
default:
return "自己回合使用。翻出與存活人數相同的牌，每人隨機獲得一張。害死人算使用者親手殺死。";
}
}
}
class Deck{
 static Load(path){
let text;
{let fs=new FileStream(path,FileMode.Open,FileAccess.Read,FileShare.ReadWrite);{let ms=new MemoryStream();{
fs.CopyTo(ms);
let b=ms.ToArray();
try{
text=new UTF8Encoding(false,true).GetString(b);
}catch($e){{text=Encoding.Default.GetString(b);}}
}}}
return Deck.Parse($T.String_TrimStart(text,["\ufeff"]),IOPath.GetFileName(path));
}
 static Parse(text,file="cards.csv"){
let list=[];
let lines=$T.String_Split($T.String_Replace(text,"\r",""),["\n"]);
let id=1;
for(let i=1;i<lines.length;i++){
if($T.String_Trim($T.String_Trim(lines[i]),[","]).length===0){continue;}
let f=$T.String_Split(lines[i],[","]);
for(let k=0;k<f.length;k++){f[k]=$T.String_Trim($T.String_Trim(f[k]),["\""]);}
let where=$s(file)+" 第 "+(i+1)+" 列：";
if(f.length<4){throw new FormatException($s(where)+"欄位不足");}
let count;
if(!$T.Int32_TryParse(f[3],{get v(){return count;},set v($){count=$;}})||count<0||count>200){throw new FormatException($s(where)+"張數不正確");}
let func=Deck.Find(f[0],$s(where)+"功能",Func.Lock,Func.Doc,((x)=>Names.Of$4(x)));
let cn=$T.String_Replace($T.String_Replace(f[1],"+",""),"＋","");
let mixed=cn==="紅黑"||cn==="藍黑";
if(mixed){cn=$T.String_Substring(cn,0,1);}
let color=Deck.Find(cn,$s(where)+"顏色",CardColor.Red,CardColor.Black,((x)=>Names.Of(x)));
let trans=Deck.Find(f[2],$s(where)+"傳遞方式",Trans.Cipher,Trans.Text,((x)=>Names.Of$2(x)));
let pf=Faction.Lurker;
let pe=ProbeEffect.Discard;
let pt=null;
if(func===Func.Probe){
if(f.length<7){throw new FormatException($s(where)+"試探需要填寫猜測身份、效果、宣稱");}
pf=Deck.Find(f[4],$s(where)+"試探身份",Faction.Lurker,Faction.Bystander,((x)=>Names.Of$3(x)));
if(f[5]==="棄1"){pe=ProbeEffect.Discard;}
else {if(f[5]==="抽1"){pe=ProbeEffect.Draw;}
else {throw new FormatException($s(where)+"試探效果只能填 棄1 或 抽1");}}
pt=f[6];
}
for(let n=0;n<count;n++){list.push($init(new Card(),$o1=>{$o1.Id=id++;$o1.Func=func;$o1.Color=color;$o1.Mixed=mixed;$o1.Trans=trans;$o1.ProbeFaction=pf;$o1.ProbeEffect=pe;$o1.ProbeText=pt;}));}
}
if(list.length<30){throw new FormatException($s(file)+" 的總張數太少（"+list.length+" 張），無法進行遊戲");}
return list;
}
 static Find(s,where,first,last,name){
for(let i=Convert.ToInt32(first);i<=Convert.ToInt32(last);i++){if(name(i)===s){return $T.Enum_ToObject(null,i);}}
throw new FormatException($s(where)+"「"+$s(s)+"」無法辨識");
}
}
class Emotes{
 static Hello=0;
 static Thanks=1;
 static Sorry=2;
 static Bye=3;
 static Angry=4;
 static Text(r,k){
return r===Role.None?Emotes.Unknown[k]:$dg(Emotes.Lines,r)[k];
}
 static Voice(r,k){
return "語音_"+$s((r===Role.None?"神秘人":Names.Of$6(r)))+"_"+$s(Emotes.Files[k]);
}
}
$lazy(Emotes,{
 Names:()=>["你好","謝謝","對不起","再見","我生氣了"],
 Files:()=>["你好","謝謝","對不起","再見","生氣"],
 Unknown:()=>["你好，很高興在這裡見到你。","謝謝你，我會記住這件事的。","對不起，這次是我的不對。","再見，我們下次有緣再會。","你聽好了，我現在很生氣。"],
 Lines:()=>new Map([[Role.LaoGui,["你好，放心，我一直都在。","這份情我記下了，謝謝。","抱歉，有些事我不能說。","別找我，我會去找你的。","別逼我掀開最後的底牌！"]],[Role.Coder,["你好，訊號很清楚，請說。","電報收到了，非常謝謝你。","對不起，我譯錯了一個字。","本次通訊結束，我們再見。","你害我整份電報都要重譯！"]],[Role.LaoQiang,["你來啦，坐下喝杯茶吧。","謝謝你啊，我的老朋友。","對不起，是我老糊塗了。","慢慢走，我們後會有期。","我這把老骨頭，可還沒生鏽！"]],[Role.HuangQue,["你好，我已經等你很久了。","謝謝你，替我帶了路。","抱歉，這一步是我先走了。","再見，我會一直在你身後。","你該回頭看看身後了。"]],[Role.ShanLing,["你好，別擋住我的視線。","謝謝，這次算我欠你一次。","抱歉，剛才是我手滑了。","再見，走吧，不用回頭。","你已經在我的準星裡了。"]],[Role.Beauty,["你好呀，有沒有想我？","你真是貼心，謝謝你呀。","對不起嘛，別生我的氣。","真捨不得你，再見囉。","討厭，人家真的生氣了！"]],[Role.XiaoBai,["你好，猜猜看我是誰？","謝謝你，算你便宜一點。","抱歉，看來是我認錯人了。","再見，下次我會換一張臉。","這個玩笑，開得太過分了！"]],[Role.Chief,["你好，請坐，我們慢慢談。","很好，這次記你一功。","抱歉，這是我的疏失。","今天就談到這裡，再見。","你以為我什麼都不知道嗎？"]],[Role.Killer,["你好，有人出錢要買你的命。","謝謝，尾款就不用了。","抱歉，這只是我的工作。","再見，放心，不會太痛的。","你的價碼，剛剛漲了一倍。"]],[Role.Tuxedo,["你好，今晚的夜色真美。","非常感謝你，我的朋友。","非常抱歉，請原諒我的失禮。","舞會結束了，我們下次再見。","這位朋友，請注意你的風度！"]],[Role.QiBai,["你好，今天的風很舒服。","謝謝你，我會記住的。","對不起，是我疏忽了。","我先走了，你多保重。","我不想動手，請你適可而止。"]],[Role.DaoFeng,["你好，讓我看看你的刀。","謝謝，你是個痛快的人。","抱歉，這次是我失手了。","我先走了，不用送我了。","你有膽再說一次試試看！"]],[Role.LiuJie,["你好，今天哪裡不舒服？","很好，謝謝你今天的配合。","抱歉，可能會有一點痛。","記得按時回診，再見。","你再亂動，我就不客氣了！"]],[Role.XiaoMaGe,["你好，我們好久不見了。","多謝你了，我的好兄弟。","對不起，這次是我欠你的。","你多保重，我們江湖再見。","我警告你，不要碰我的底線！"]],[Role.JiuJiu,["你好，你的錢包還在嗎？","謝謝你，那我就收下了。","抱歉，我的手自己會動。","東西到手了，我先走一步！","可惡，那是我先看上的！"]],[Role.Beret,["你好，一切準備就緒。","報告，感謝你的火力支援！","抱歉，是我判斷錯誤。","任務順利結束，我們再見！","你這是在公然違抗命令！"]],[Role.Viper,["你好啊，靠近一點說話。","謝謝，這個消息真不錯。","抱歉，我忍不住咬了一口。","再見，路上小心，你慢慢走。","你剛才踩到我的尾巴了。"]],[Role.BlackRose,["你好，要不要陪我喝一杯？","謝謝你，這一杯我敬你。","抱歉，我把你刺傷了。","再見，今天晚上很愉快。","你把酒灑在我的裙子上了！"]],[Role.EMei,["你好，你來得正好，請坐。","你有心了，我在這裡謝謝你。","抱歉，是我算錯了一步。","今天就先到這裡，再見。","凡事留一線，你不要欺人太甚！"]],[Role.LaoJin,["歡迎歡迎，裡面請坐。","謝謝你的關照，大家一起發財。","抱歉，這筆錢算我的。","慢走啊，有空下次再來。","你這是要砸我的招牌嗎？"]],[Role.FuPing,["你好，我只是剛好路過。","真的很謝謝你願意幫我。","對不起，我沒有別的選擇。","再見，希望還能遇見你。","為什麼每一次受傷的都是我？"]],[Role.DaiLi,["你好，久仰你的大名。","謝謝，這份人情我一定還。","抱歉，請你多多包涵。","再見，門外有人會送你。","我在笑，不代表我不生氣。"]],[Role.Holmes,["你好，你剛從外地回來吧？","謝謝，這是關鍵的線索。","抱歉，是我推理錯了。","真相已經大白，再見。","你說的話，到處都是漏洞！"]],[Role.Perfume,["你好，你聞到香味了嗎？","謝謝你，再靠近我一點。","抱歉，香味有一點濃。","再見，別忘了我的味道。","你真的讓我覺得很掃興。"]],[Role.SteelK,["你好，身份已經確認。","謝謝，資料已經收到。","對不起，系統發生錯誤。","再見，通訊即將中斷。","警告，你已經惹怒我了。"]]])});
class GameOverException extends Exception{
 Winner=0;
 Also=[];
 constructor(w){super();this.Winner=w;}
}
class PlayerState{
 Seat=0;
 Name=null;
 Kind=0;
 Level=0;
 Identity=0;
 WantRole=Role.None;
 WantFaction=Faction.None;
 Role=Role.None;
 RoleUp=false;
 RoleKnown=false;
 Hand=[];
 Intel=[];
 KnownTo=new Set([]);
 Joined=false;
 Alive=true;
 Killed=false;
 Revealed=false;
 Connected=true;
 Auto=false;
 Kills=0;
 LimitUsed=false;
 Armored=false;
 Flipped=false;
 Unmasked=false;
 DeathWin=false;
 Probes=[];
 FirstDeath=false;
 LaterDeath=false;
 KilledClean=false;
 KilledLater=false;
 KilledRich=false;
 Num(c){
return $L.Count(this.Intel,((x)=>x.Has(c)));
}
 Is(r){
return this.Alive&&this.Role===r&&this.RoleUp;
}
}
class Engine{
 phase=0;
 P=null;
 get Started(){
return this.started;
}
 get Over(){
return this.over;
}
 io=null;
 rng=null;
 setup=null;
 useRoles=false;
 deck=null;
 discard=[];
 removed=[];
 limbo=[];
 stack=[];
 locked=new Set([]);
 lured=new Set([]);
 skillLocked=new Set([]);
 skillLured=new Set([]);
 transit=null;
 turn=0;
 round=0;
 askId=0;
 stackId=0;
 get TurnSeat(){
return this.started&&!this.over?this.turn:(-1);
}
 get TurnNo(){
return this.round;
}
 sent=false;
 over=false;
 started=false;
 ending=false;
 takenBySkill=false;
 lastKiller=(-1);
 encrypted=false;
 cold=false;
 swift=(-1);
 turnUsed=new Set([]);
 fresh=new Set([]);
 hold=false;
 total=0;
 mix=$arr(15,0);
 async Setup(){
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Prepare;})));
if(this.useRoles){(await this.ChooseRoles());}
let ids=[];
for(let i=0;i<this.setup.Lurker;i++){ids.push(Faction.Lurker);}
for(let i=0;i<this.setup.Bureau;i++){ids.push(Faction.Bureau);}
for(let i=0;i<this.setup.Bystander;i++){ids.push(Faction.Bystander);}
this.Shuffle(ids);
this.Shuffle(this.deck);
let got=new Set([]);
for(let p of $it(this.Wishers(((p)=>p.WantFaction!==Faction.None)))){if($C.remove(ids,p.WantFaction)){
p.Identity=p.WantFaction;
$C.setAdd(got,p.Seat);
}}
for(let p of $it($L.Where(this.P,((x)=>!got.has(x.Seat))))){
p.Identity=ids[0];
ids.splice(0,1);
}
for(let i=0;i<this.P.length;i++){
for(let k=0;k<3;k++){this.P[i].Hand.push((await this.Pop()));}
}
for(let p of $it(this.P)){this.SupplyHand(p);}
this.turn=this.rng.Next(this.P.length);
this.started=true;
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.GameStart;$o1.Seat=this.turn;})));
(await this.OfferMulligan());
}
 Wishers(want){
let l=$L.ToList($L.Where(this.P,want));
if(l.length>1){this.Shuffle(l);}
return l;
}
 static RoleChoices(players){
return Math.max(1,Math.min(3,Math.trunc(Roles.All.length/players)));
}
 async ChooseRoles(){
let pool=$L.ToList($L.Select(Roles.All,((r)=>r.Id)));
this.Shuffle(pool);
let n=Engine.RoleChoices(this.P.length);
for(let p of $it(this.Wishers(((p)=>p.WantRole!==Role.None)))){if($C.remove(pool,p.WantRole)){p.Role=p.WantRole;}}
let who=$L.ToList($L.Where(this.P,((p)=>p.WantRole===Role.None||p.Role!==p.WantRole)));
let hand=$L.ToList($L.Select(this.P,((p)=>[])));
for(let p of $it(who)){
hand[p.Seat]=$L.ToList($L.Take(pool,n));
pool.splice(0,hand[p.Seat].length);
}
let again=(await this.PickRoles(who,hand,true));
for(let p of $it(who)){$C.addRange(pool,$L.Where(hand[p.Seat],((r)=>r!==p.Role)));}
if(again.length>0){
for(let p of $it(again)){
let old=hand[p.Seat];
this.Shuffle(pool);
let got=$L.ToList($L.Take($L.Where(pool,((r)=>!$C.has(old,r))),n));
if(got.length<n){$C.addRange(got,$L.Take($L.Where(pool,((r)=>!$C.has(got,r))),n-got.length));}
hand[p.Seat]=got;
$C.removeAll(pool,((r)=>$C.has(got,r)));
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Reroll;$o1.Seat=p.Seat;$o1.Count=n;})));
}
(await this.PickRoles(again,hand,false));
}
for(let p of $it(this.P)){p.RoleUp=p.RoleKnown=!Roles.Get(p.Role).Hidden;}
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.RoleSet;})));
}
 async PickRoles(who,hand,canReroll){
let asks=$L.ToList($L.Select(who,((p)=>{
let o=$L.ToList($L.Select(hand[p.Seat],((r)=>$init(new Option(),$o1=>{$o1.Kind=OptKind.Pick;$o1.Role=r;}))));
if(canReroll){o.push($init(new Option(),$o1=>{$o1.Kind=OptKind.No;$o1.Role=Role.None;}));}
return $init(new Ask(),$o1=>{$o1.Id=++this.askId;$o1.Seat=p.Seat;$o1.Kind=AskKind.Role;$o1.Options=this.Number(o);$o1.Text=canReroll?(p.WantRole!==Role.None?"「"+$s(Roles.Get(p.WantRole).Name)+"」被其他玩家抽中了，請另選一位":"選擇你的角色"):"重骰後的角色，請選擇一位";});
})));
let ans=(await this.io.Ask(asks));
let again=[];
for(let q of $it(asks)){
let a;
let o=$C.tryGet(ans,q.Seat,{get v(){return a;},set v($){a=$;}},null)?($L.FirstOrDefault(q.Options,((x)=>x.Id===a.OptionId))??q.Options[0]):q.Options[0];
if(o.Kind===OptKind.No){again.push(this.P[q.Seat]);}
else {this.P[q.Seat].Role=o.Role;}
}
return again;
}
 async OfferMulligan(){
let asks=$L.ToList($L.Select(this.P,((p)=>$init(new Ask(),$o1=>{$o1.Id=++this.askId;$o1.Seat=p.Seat;$o1.Kind=AskKind.Mulligan;$o1.Options=this.YesNo();$o1.Text=$s((p.WantFaction!==Faction.None&&p.WantFaction!==p.Identity?"想要的陣營沒抽中，你是"+$s(Names.Of$3(p.Identity))+"。":""))+"要更換全部手牌嗎？只有這一次機會";}))));
let ans=(await this.io.Ask(asks));
let who=$L.ToList($L.Select($L.Where(asks,((q)=>ans.has(q.Seat)&&$dg(ans,q.Seat).OptionId===0)),((q)=>this.P[q.Seat])));
if(who.length===0){return;}
for(let p of $it(who)){
$C.addRange(this.deck,p.Hand);
p.Hand.length=0;
}
this.Shuffle(this.deck);
for(let p of $it(who)){for(let k=0;k<3;k++){p.Hand.push((await this.Pop()));}}
for(let p of $it(who)){this.SupplyHand(p);}
for(let p of $it(who)){(await this.io.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Mulligan;$o1.Seat=p.Seat;$o1.Count=3;$o1.Cards=$L.ToList(p.Hand);}),[p.Seat]));}
}
 async Run(){
try{
(await this.Setup());
while(true){
if(this.P[this.turn].Alive){(await this.PlayTurn(this.P[this.turn]));}
if($L.All(this.P,((p)=>!p.Alive))){throw new GameOverException((-1));}
do {this.turn=this.Next(this.turn,1);} while(!this.P[this.turn].Alive);
}
}catch($e){if($e instanceof GameOverException){let g=$e;this.ending=true;
let thief;
let ways=(await this.WinnersOf(g.Winner,g.Also,{get v(){return thief;},set v($){thief=$;}}));
this.over=true;
let sole=ways.indexOf(WinWay.Last);
(await this.io.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.GameOver;$o1.Seat=g.Winner;$o1.Target=thief;$o1.Flag=sole>=0&&this.lastKiller===sole;$o1.Count=sole<0?0:this.P[sole].Kills;$o1.Ways=ways;$o1.Winners=$L.ToList($L.Select($L.Where(this.P,((p)=>ways[p.Seat]!==WinWay.None)),((p)=>p.Seat)));$o1.Factions=$L.ToList($L.Select(this.P,((p)=>p.Identity)));}),null));}else throw $e;}
}
 lap=0;
 lapped=new Set([]);
 async PlayTurn(p){
this.sent=false;
this.locked.clear();
this.skillLocked.clear();
this.lured.clear();
this.skillLured.clear();
this.turnUsed.clear();
this.encrypted=this.cold=false;
this.swift=(-1);
this.fresh.clear();
this.round++;
let newLap=this.lap===0||this.lapped.has(p.Seat);
if(newLap){
this.lap++;
this.lapped.clear();
}
$C.setAdd(this.lapped,p.Seat);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.TurnStart;$o1.Seat=p.Seat;$o1.Count=this.lap;$o1.Flag=newLap;})));
(await this.OfferSword(p));
(await this.DrawPhase(p));
while(p.Alive){
(await this.CheckAmmo());
let opts=this.MainOptions(p);
if(p.Hand.length===0){
if(!this.sent&&!$L.Any(opts,((o)=>o.Kind===OptKind.Skill))){
(await this.LoseByNoIntel(p));
break;
}
if(this.sent&&opts.length===1){
if((await this.LastCall())){continue;}
break;
}
if(!this.sent){opts.push($init(new Option(),$o1=>{$o1.Kind=OptKind.EndTurn;$o1.Id=opts.length;}));}
}
let a=(await this.AskOne(p.Seat,AskKind.Main,opts,0,null));
let o1=$L.FirstOrDefault(opts,((x)=>x.Id===a.OptionId));
if(o1==null){continue;}
if(o1.Kind===OptKind.EndTurn){
if(!this.sent){
(await this.LoseByNoIntel(p));
break;
}
if((await this.LastCall())){continue;}
break;
}
if(o1.Kind===OptKind.Send){(await this.DoSend(p,$L.First(p.Hand,((x)=>x.Id===o1.CardId)),a.Target,o1.Skill));}
else {if((await this.Activate(p,o1,a.Target))){(await this.RunStack(Engine_Stage.Main));}}
}
(await this.CheckAmmo());
(await this.EndArmor());
this.locked.clear();
this.skillLocked.clear();
this.lured.clear();
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.TurnEnd;$o1.Seat=p.Seat;})));
}
 async LastCall(){
let n=this.stackId,k=this.acts;
(await this.RunStack(Engine_Stage.End));
return n!==this.stackId||k!==this.acts;
}
 acts=0;
 MainOptions(p){
let list=[];
let others=this.Others(p.Seat);
for(let c of $it(p.Hand)){
if(!this.sent){list.push($init(new Option(),$o1=>{$o1.Kind=OptKind.Send;$o1.CardId=c.Id;$o1.Func=c.Func;$o1.Targets=c.Trans===Trans.Direct&&others.length>0?others:null;}));}
if(!this.sent){this.AddDirectSkill(p,c,list);}
let t;
if(this.CanPlay(p,c.Func,Engine_Stage.Main,{get v(){return t;},set v($){t=$;}})){list.push($init(new Option(),$o1=>{$o1.Kind=OptKind.Play;$o1.CardId=c.Id;$o1.Func=c.Func;$o1.Targets=t;}));}
}
if(!this.sent){this.AddLockSkills(p,list);}
this.AddAnyCard(p,list,Engine_Stage.Main);
this.AddTurnSkills(p,list);
this.AddAnytimeSkills(p,list);
if(this.sent){list.push($init(new Option(),$o1=>{$o1.Kind=OptKind.EndTurn;}));}
return this.Number(list);
}
 async DrawCards(p,n,turnDraw=false){
let got=[];
for(let i=0;i<n;i++){
let c=(await this.Pop());
if(c==null){break;}
p.Hand.push(c);
got.push(c);
}
if(turnDraw){this.SupplyDraw(p,got);}
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Draw;$o1.Seat=p.Seat;$o1.Count=got.length;$o1.Cards=got;}),[p.Seat]));
return got;
}
 Supply=false;
 NoSwap=false;
 dry=new Map([]);
 static SupplyFor(r){
switch(r){
case Role.QiBai:
return [Func.Lock];
case Role.Perfume:
return [Func.Lock,Func.Lure];
case Role.Chief:case Role.LiuJie:case Role.DaiLi:
return [Func.Probe];
case Role.Coder:
return [Func.Decode,Func.Expose];
default:
return null;
}
}
 SupplyHand(p){
let f=this.Supply?Engine.SupplyFor(p.Role):null;
if(f==null){return;}
$ds(this.dry,p.Seat,0);
if(!$L.Any(p.Hand,((c)=>$L.Contains(f,c.Func)))){this.SupplySwap(p,p.Hand,f);}
}
 SupplyDraw(p,got){
let f=this.Supply?Engine.SupplyFor(p.Role):null;
if(f==null){return;}
let n;
$C.tryGet(this.dry,p.Seat,{get v(){return n;},set v($){n=$;}},0);
if($L.Any(got,((c)=>$L.Contains(f,c.Func)))){
$ds(this.dry,p.Seat,0);
return;
}
if(n===0){
$ds(this.dry,p.Seat,1);
return;
}
if(this.SupplySwap(p,got,f)){$ds(this.dry,p.Seat,0);}
}
 SupplySwap(p,got,f){
let at=$L.ToList($L.Where($L.Range(0,this.deck.length),((i)=>$L.Contains(f,this.deck[i].Func))));
if(at.length===0||got.length===0){return false;}
let k=at[this.rng.Next(at.length)];
let old=got[got.length-1],c=this.deck[k];
this.deck[k]=old;
p.Hand[p.Hand.indexOf(old)]=c;
if(got!==p.Hand){got[got.length-1]=c;}
return true;
}
 async Pop(){
if(this.deck.length===0&&this.discard.length>0){
$C.addRange(this.deck,this.discard);
this.discard.length=0;
this.Shuffle(this.deck);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Reshuffle;$o1.Count=this.deck.length;})));
}
if(this.deck.length===0){return null;}
let c=this.deck[this.deck.length-1];
this.deck.splice(this.deck.length-1,1);
return c;
}
 async DoSend(p,card,target,by){
if(by!==Skill.None){
p.LimitUsed=true;
(await this.Show(p,by,$C.has(this.Others(p.Seat),target)?target:(-1)));
}
let mode=by===Skill.None?card.Trans:Trans.Direct;
$C.remove(p.Hand,card);
this.sent=true;
this.lured.clear();
this.skillLured.clear();
if(mode!==Trans.Direct||!$C.has(this.Others(p.Seat),target)){target=(-1);}
this.transit=$init(new Engine_Transit(),$o1=>{$o1.Card=card;$o1.Sender=p.Seat;$o1.At=p.Seat;$o1.Target=target;$o1.Mode=mode;$o1.FaceUp=mode===Trans.Text;});
$C.setAdd(this.transit.Known,p.Seat);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Declare;$o1.Seat=p.Seat;$o1.Target=target;$o1.Trans=mode;$o1.Card=card;}),this.SeeTransit()));
if(by===Skill.HeiWen&&target>=0){
$C.setAdd(this.locked,target);
$C.setAdd(this.skillLocked,target);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Locked;$o1.Seat=p.Seat;$o1.Target=target;$o1.Func=Func.Lock;$o1.Skill=by;})));
(await this.OfferFlipDraw(this.P[target]));
}
if((await this.Travel(Engine_Stage.Declare))){return;}
if(mode===Trans.Direct){
if(target>=0&&this.Toward===target){
(await this.MoveTo(target));
if((await this.Travel(Engine_Stage.Arrive))){return;}
let ok=this.P[target].Alive&&!this.transit.Reversed;
if(ok&&(await this.Accepts(target))){
(await this.Receive(target));
return;
}
this.transit.Refused=true;
if(ok){
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Refuse;$o1.Seat=target;})));
if((await this.Travel(Engine_Stage.Declare))){return;}
}
}
(await this.ComeBack(p));
return;
}
for(let first=true;;first=false){
if(!first&&(await this.Travel(Engine_Stage.Declare))){return;}
let cur=this.Toward;
if(cur===p.Seat){
(await this.ComeBack(p));
return;
}
(await this.MoveTo(cur));
if((await this.Travel(Engine_Stage.Arrive))){return;}
if(this.transit.Reversed){
this.transit.Reversed=false;
this.transit.Dir=-(this.transit.Dir);
continue;
}
if(!this.P[cur].Alive){continue;}
if((await this.Accepts(cur))){
(await this.Receive(cur));
return;
}
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Refuse;$o1.Seat=cur;})));
}
}
 get Toward(){
if(this.transit.Must>=0){return this.transit.Must;}
if(this.transit.Mode===Trans.Direct){return !this.transit.Refused&&this.transit.Target>=0&&this.P[this.transit.Target].Alive&&!this.Skips(this.transit.Target)?this.transit.Target:this.transit.Sender;}
let s=this.transit.At;
do {s=this.Next(s,this.transit.Dir);} while(s!==this.transit.Sender&&(!this.P[s].Alive||this.Skips(s)));
return s;
}
 Skips(seat){
return this.lured.has(seat)&&(!this.locked.has(seat)||this.skillLured.has(seat));
}
 async Travel(st){
while(true){
let home=this.transit.At;
(await this.RunStack(st));
if((await this.Pushed())){return true;}
if(this.transit.Taker<0){return false;}
while(this.transit.Taker>=0){
let s=this.transit.Taker;
this.transit.Taker=(-1);
if(!this.P[s].Alive){continue;}
(await this.Trap(s));
if(!this.P[s].Alive){continue;}
(await this.RunStack(Engine_Stage.Arrive));
if((await this.Pushed())){return true;}
if(this.transit.Taker>=0||!this.P[s].Alive||this.Skips(s)){continue;}
if((await this.Accepts(s))){
(await this.Caught(s));
return true;
}
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Refuse;$o1.Seat=s;})));
}
(await this.MoveTo(home));
if(st===Engine_Stage.Arrive&&!this.P[home].Alive){return false;}
}
}
 async Pushed(){
let to=this.transit.Push;
this.transit.Push=(-1);
if(to<0||!this.P[to].Alive){return false;}
this.transit.Must=to;
if((await this.Travel(Engine_Stage.Declare))){return true;}
if(!this.P[to].Alive){
this.transit.Must=(-1);
return false;
}
(await this.MoveTo(to));
if((await this.Travel(Engine_Stage.Arrive))){return true;}
this.transit.Must=(-1);
this.transit.Reversed=false;
if(!this.P[to].Alive){return false;}
(await this.Receive(to));
return true;
}
 async ComeBack(p){
this.transit.Reversed=false;
this.transit.Back=true;
(await this.MoveTo(p.Seat));
(await this.RunStack(Engine_Stage.Arrive));
(await this.Receive(p.Seat));
}
 async Accepts(seat){
if(this.locked.has(seat)){return true;}
return (await this.AskOne(seat,AskKind.Receive,this.YesNo(),0,null)).OptionId===0;
}
 async MoveTo(seat){
let from=this.transit.At;
this.transit.At=seat;
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Move;$o1.Seat=from;$o1.Target=seat;$o1.Trans=this.transit.Mode;$o1.Card=this.transit.Card;}),this.SeeTransit()));
}
 async Receive(seat){
let c=this.transit.Card;
let from=this.transit.Sender;
if(!this.P[seat].Alive){
this.transit=null;
this.discard.push(c);
return;
}
this.transit=null;
(await this.Gain(this.P[seat],c,from,from,true));
(await this.ReadDoc(this.P[seat],c));
}
 async Gain(p,c,source,animFrom,passed,drawFirst=0){
p.Intel.push(c);
$C.setAdd(this.fresh,c.Id);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Receive;$o1.Seat=p.Seat;$o1.Target=animFrom;$o1.Card=c;$o1.Flag=passed;})));
let good=c.Color!==CardColor.Black,fake=c.Has(CardColor.Black);
if(drawFirst>0){(await this.DrawCards(p,drawFirst));}
if(fake){(await this.CheckDeath(p,source));}
(await this.AfterAny(p,passed?source:(-1)));
if(good){(await this.AfterGood(p,passed?source:(-1)));}
if(fake){(await this.AfterFake(p,passed?source:(-1)));}
}
 async CheckDeath(p,source){
if(p.Num(CardColor.Black)<3||!p.Alive){return;}
if(p.Armored){
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Guarded;$o1.Seat=p.Seat;$o1.Card=$L.LastOrDefault(p.Intel,((c)=>c.Has(CardColor.Black)));$o1.Count=p.Num(CardColor.Black);$o1.Role=p.Role;$o1.Skill=Skill.HeJin;})));
return;
}
if(p.Is(Role.XiaoMaGe)&&(await this.WantLimit(p,Skill.ShaShen,"死亡之前先發動英雄本色？",(-1)))){
(await this.Valor(p));
if(!p.Alive||p.Num(CardColor.Black)<3){return;}
}
(await this.Dying(p,source));
}
 async Dying(p,source){
if((await this.TryRescue(p))){return;}
this.hold=true;
p.Alive=false;
p.Killed=true;
p.RoleKnown=true;
this.lastKiller=source>=0&&source!==p.Seat?source:(-1);
if(this.lastKiller>=0){this.P[this.lastKiller].Kills++;}
let order=$L.Count(this.P,((x)=>x.Killed));
p.FirstDeath=order===1;
p.LaterDeath=order>=2;
if(source>=0&&source!==p.Seat){
if(p.Num(CardColor.Red)+p.Num(CardColor.Blue)>=3){this.P[source].KilledRich=true;}
if(p.Num(CardColor.Red)+p.Num(CardColor.Blue)===0){this.P[source].KilledClean=true;}
if(order>=2){this.P[source].KilledLater=true;}
}
this.DeathMission(p);
let heir=p.DeathWin?null:(await this.OfferTakeIdentity(p));
p.Revealed=true;
this.hold=false;
let call=!this.joinAsked&&this.CanJoin&&(p.Identity===Faction.Lurker||p.Identity===Faction.Bureau);
if(call){this.joinAsked=true;}
let hand=$L.ToList(p.Hand);
$C.addRange(this.limbo,hand);
p.Hand.length=0;
$C.addRange(this.discard,p.Intel);
p.Intel.length=0;
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Death;$o1.Seat=p.Seat;$o1.Factions=[p.Identity];$o1.Role=p.Role;})));
(await this.OnDeath(p,hand,heir));
if(call){(await this.OfferJoin(p));}
}
 async LoseByNoIntel(p){
p.Alive=false;
p.RoleKnown=true;
this.lastKiller=(-1);
$C.addRange(this.discard,p.Hand);
$C.addRange(this.discard,p.Intel);
p.Hand.length=0;
p.Intel.length=0;
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.OutOfIntel;$o1.Seat=p.Seat;})));
}
 CheckWin(){
if(!this.started||this.over||this.ending||this.hold){return;}
let left=$L.ToList($L.Where(this.P,((p)=>p.Alive)));
let swept=left.length===1||left.length>1&&left[0].Identity!==Faction.Bystander&&$L.All(left,((p)=>p.Identity===left[0].Identity));
let done=$L.ToList($L.Where(this.InOrder(this.turn-1+this.P.length),((p)=>p.DeathWin||p.Alive&&(swept||this.Reached(p.Seat)))));
if(done.length===0){return;}
let g=new GameOverException(done[0].Seat);
if(done[0].Identity===Faction.Bystander){g.Also=$L.ToList($L.Select($L.Where($L.Skip(done,1),((p)=>p.Identity===Faction.Bystander)),((p)=>p.Seat)));}
throw g;
}
 async Push(seat,c,f,sk,target,firm){
let it=$init(new Engine_Item(),$o1=>{$o1.Id=++this.stackId;$o1.Seat=seat;$o1.Card=c;$o1.Target=target;$o1.As=f;$o1.Skill=sk;$o1.Firm=firm;});
if(f===Func.Probe){it.Known=new Set([seat,target]);}
this.stack.push(it);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.PlayCard;$o1.Seat=seat;$o1.Target=target;$o1.StackId=it.Id;$o1.Func=f;$o1.Skill=sk;$o1.Card=c;$o1.Role=this.P[seat].Role;}),it.Known));
}
 async RunStack(st){
this.phase=st;
while(true){
while(this.stack.length>0&&this.stack[this.stack.length-1].Cancelled){this.stack.splice(this.stack.length-1,1);}
if(this.stack.length===0){
if(st===Engine_Stage.Main){return;}
if(st!==Engine_Stage.End&&(this.transit.Taker>=0||this.transit.Push>=0||this.transit.Reversed)){return;}
if(st===Engine_Stage.Arrive&&!this.P[this.transit.At].Alive){return;}
}
let quick=this.stack.length>0&&this.stack[this.stack.length-1].Seat===this.swift&&this.stack[this.stack.length-1].Card!=null;
if(!quick&&(await this.AskResponses(st))){continue;}
if(this.stack.length===0){return;}
let top=this.stack[this.stack.length-1];
this.stack.splice(this.stack.length-1,1);
(await this.Resolve(top));
}
}
 async AskResponses(st){
let asks=[];
for(let p of $it($L.Where(this.P,((x)=>x.Alive)))){asks.push($init(new Ask(),$o1=>{$o1.Id=++this.askId;$o1.Seat=p.Seat;$o1.Kind=AskKind.Respond;$o1.Timeout=1;$o1.Options=this.ResponseOptions(p,st);$o1.AtMe=st===Engine_Stage.Arrive&&this.transit.At===p.Seat;}));}
let ans=(await this.io.Ask(asks));
let last=this.stack.length>0?this.stack[this.stack.length-1].Seat:this.turn;
for(let i=1;i<=this.P.length;i++){
let s=(last+i)%this.P.length;
let a;
if(!$C.tryGet(ans,s,{get v(){return a;},set v($){a=$;}},null)){continue;}
let o=$L.FirstOrDefault($L.First(asks,((x)=>x.Seat===s)).Options,((x)=>x.Id===a.OptionId));
if(o==null){continue;}
this.acts++;
(await this.Activate(this.P[s],o,a.Target));
return true;
}
return false;
}
 ResponseOptions(p,st){
let list=[];
let free=this.Free;
for(let c of $it(p.Hand)){
let t;
if(this.CanPlay(p,c.Func,st,{get v(){return t;},set v($){t=$;}})){list.push($init(new Option(),$o1=>{$o1.Kind=OptKind.Play;$o1.CardId=c.Id;$o1.Func=c.Func;$o1.Targets=t;}));}
}
let passing=st===Engine_Stage.Declare&&free;
if(passing){this.AddLockSkills(p,list);}
this.AddAnyCard(p,list,st);
this.AddResponseSkills(p,list,passing,st===Engine_Stage.Arrive&&free&&this.transit.At===p.Seat);
if(!this.Settled(st)){this.AddAnytimeSkills(p,list);}
return this.Number(list);
}
 Settled(st){
return st===Engine_Stage.Arrive&&this.stack.length===0;
}
 get Free(){
return this.transit!=null&&this.transit.Taker<0&&this.transit.Push<0&&!this.transit.Reversed;
}
 CanPlay(p,f,st,t){
t.v=null;
let mine=p.Seat===this.turn,main=st===Engine_Stage.Main&&this.stack.length===0&&mine,moving=st===Engine_Stage.Declare&&this.Free,atMe=st===Engine_Stage.Arrive&&this.Free&&this.transit.At===p.Seat;
switch(f){
case Func.Lock:
t.v=this.LockTargets(p);
return t.v.length>0&&(main&&!this.sent||moving&&(mine||p.Is(Role.QiBai)));
case Func.Probe:
t.v=this.Others(p.Seat);
return main&&t.v.length>0;
case Func.Chaos:
return main;
case Func.Burn:
t.v=this.BurnTargets();
return t.v.length>0&&!this.Settled(st);
case Func.Expose:
t.v=$L.ToList($L.Reverse($L.Select($L.Where(this.stack,((x)=>x.ExposableBy(false)&&x.Seat!==p.Seat)),((x)=>x.Id))));
return t.v.length>0;
case Func.Lure:
t.v=this.LureTargets(p);
return moving&&t.v.length>0;
case Func.Intercept:
return moving&&!this.encrypted&&!mine&&!this.Skips(p.Seat);
case Func.Swap:
return (moving||st===Engine_Stage.Arrive&&this.Free)&&!this.encrypted;
case Func.Transfer:
t.v=this.Others(p.Seat);
return atMe&&this.transit.Must!==p.Seat&&!this.encrypted&&!this.transit.Back&&!this.locked.has(p.Seat)&&t.v.length>0;
case Func.Gamble:
t.v=$L.ToList($L.Select($L.Where(this.P,((x)=>x.Alive)),((x)=>x.Seat)));
return main&&this.deck.length>0;
case Func.Weigh:
return main&&p.Hand.length>1;
case Func.Reinforce:
return main;
case Func.Return:
return atMe&&this.transit.Must!==p.Seat&&!this.encrypted&&!this.transit.Back&&!this.locked.has(p.Seat);
case Func.Decode:
return atMe&&!this.encrypted&&!this.transit.Back;
default:
return false;
}
}
 BurnTargets(){
return $L.ToList($L.Select($L.Where(this.P,((x)=>x.Alive&&x.Num(CardColor.Black)>0)),((x)=>x.Seat)));
}
 LockTargets(p){
return $L.ToList($L.Where(this.Others(p.Seat),((x)=>!this.locked.has(x))));
}
 LureTargets(p){
return $L.ToList($L.Select($L.Where(this.P,((x)=>x.Alive&&x.Seat!==p.Seat&&x.Seat!==this.turn&&!this.locked.has(x.Seat)&&!this.lured.has(x.Seat))),((x)=>x.Seat)));
}
 async Resolve(it){
let e=$init(new GameEvent(),$o1=>{$o1.Seat=it.Seat;$o1.Target=it.Target;$o1.StackId=it.Id;$o1.Func=it.As;$o1.Skill=it.Skill;$o1.Type=Ev.Fizzle;});
let gone=!this.P[it.Seat].Alive||it.As!==Func.Expose&&it.Target>=0&&!this.P[it.Target].Alive;
if(!gone&&it.As===Func.None){
(await this.ResolveSkill(it));
return;
}
let negatedCard=false;
gone|=this.encrypted&&it.Skill===Skill.None&&(it.As===Func.Intercept||it.As===Func.Swap||it.As===Func.Transfer||it.As===Func.Decode);
if(!gone){{let guess,luck,hands,t,burn,hit;switch(it.As){
case Func.Lock:
$C.setAdd(this.locked,it.Target);
if(it.Skill!==Skill.None){$C.setAdd(this.skillLocked,it.Target);}
e.Type=Ev.Locked;
break;
case Func.Lure:
if(this.transit.Taker>=0||this.locked.has(it.Target)&&(it.Skill!==Skill.ShengDong||this.skillLocked.has(it.Target))){break;}
$C.setAdd(this.lured,it.Target);
if(it.Skill===Skill.ShengDong){$C.setAdd(this.skillLured,it.Target);}
e.Type=Ev.Lured;
break;
case Func.Intercept:
if(this.transit.Taker>=0&&(it.Skill===Skill.None||this.takenBySkill)){break;}
if(this.transit.Taker<0){this.transit.Victim=this.Toward;}
this.transit.Changed=false;
this.takenBySkill=it.Skill!==Skill.None;
this.transit.Taker=it.Seat;
this.transit.At=it.Seat;
e.Type=Ev.Intercepted;
break;
case Func.Return:
if(this.transit.Reversed){break;}
this.transit.Reversed=true;
e.Type=Ev.Returned;
break;
case Func.Decode:
if(this.transit.Taker>=0){break;}
guess=this.transit.FaceUp?(-1):(await this.Choose(this.P[it.Seat],Skill.None,"破譯：先猜傳遞中情報的顏色",["紅色","藍色","黑色"],(-1),null));
$C.setAdd(this.transit.Known,it.Seat);
e.Type=Ev.Decoded;
e.Card=this.transit.Card;
e.Count=guess+1;
this.discard.push(it.Card);
(await this.Emit(e,this.SeeTransit()));
if(guess>=0&&this.transit.Card.Has(guess)&&(await this.AskOne(it.Seat,AskKind.Skill,this.YesNo(),1,"猜中了！要公開這張"+$s(Names.Intel$1(this.transit.Card))+"，並抽 1 張牌嗎？")).OptionId===0){
this.transit.FaceUp=true;
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Unveil;$o1.Seat=it.Seat;$o1.Card=this.transit.Card;})));
(await this.DrawCards(this.P[it.Seat],1));
}
(await this.AfterDecode());
return;
case Func.Swap:
if(this.transit.Taker>=0){break;}
this.transit.Victim=this.phase===Engine_Stage.Arrive?this.transit.At:this.Toward;
this.discard.push(this.transit.Card);
this.transit.Card=it.Card;
this.transit.FaceUp=this.transit.Changed=true;
this.transit.Known.clear();
e.Type=Ev.Replaced;
e.Card=it.Card;
(await this.Emit(e));
(await this.Trap(it.Seat));
return;
case Func.Transfer:
if(this.transit.Taker>=0||this.locked.has(it.Seat)){break;}
this.transit.Push=it.Target;
e.Type=Ev.Transferred;
break;
case Func.Gamble:
this.discard.push(it.Card);
luck=(await this.Pop());
if(luck==null){return;}
(await this.Gain(this.P[it.Target],luck,it.Seat,(-1),false));
return;
case Func.Weigh:
hands=this.P[it.Seat].Hand.length;
this.discard.push(it.Card);
if(hands===0){return;}
(await this.DropHand(this.P[it.Seat],Skill.None));
(await this.DrawCards(this.P[it.Seat],hands));
return;
case Func.Reinforce:
this.discard.push(it.Card);
(await this.DrawCards(this.P[it.Seat],this.P[it.Seat].Num(CardColor.Black)+1));
return;
case Func.Burn:
t=this.P[it.Target];
burn=(await this.PickBlack(this.P[it.Seat],t,Skill.None,"選擇要燒毀的情報"));
if(burn==null){break;}
$C.remove(t.Intel,burn);
this.discard.push(burn);
e.Type=Ev.Burned;
e.Card=burn;
break;
case Func.Expose:
hit=$L.FirstOrDefault(this.stack,((x)=>x.Id===it.Target&&(it.Skill===Skill.FanJi?!x.Cancelled:x.ExposableBy(it.Skill===Skill.JingJue))));
if(hit==null){break;}
if(it.Skill===Skill.FanJi){
hit.Cancelled=true;
this.P[it.Seat].Hand.push(hit.Card);
e.Type=Ev.Negated;
e.Target=hit.Seat;
e.Count=hit.Id;
e.Func=hit.As;
break;
}
negatedCard=hit.Card!=null;
hit.Cancelled=true;
if(hit.Card!=null){this.discard.push(hit.Card);}
e.Type=Ev.Negated;
e.Target=hit.Seat;
e.Count=hit.Id;
e.Func=hit.As;
break;
case Func.Probe:
(await this.ResolveProbe(it,e));
return;
case Func.Chaos:
(await this.ResolveChaos(it,e));
return;
}}}
if(it.Card!=null){this.discard.push(it.Card);}
(await this.Emit(e));
if(e.Type===Ev.Locked){for(let q of $it(this.InOrder(this.turn-1))){
if(q.Seat===it.Seat){
(await this.AfterLock(q));
(await this.Guard(q));
}
if(q.Seat===it.Target){(await this.OfferFlipDraw(q));}
}}
if(e.Type===Ev.Lured){(await this.Guard(this.P[it.Seat]));}
if(e.Type===Ev.Negated&&negatedCard){(await this.AfterNegated(this.P[e.Target]));}
if(e.Type===Ev.Negated&&it.Skill!==Skill.FanJi){(await this.AfterDecode());}
}
 async ResolveProbe(it,e){
let t=this.P[it.Target];
let c=it.Card;
this.removed.push(c);
for(let q of $it($L.Where(this.InOrder(this.turn-1),((x)=>x.Alive)))){
if(q.Seat===it.Seat&&q.Is(Role.Chief)){
(await this.Show(q,Skill.GeQiang,(-1)));
(await this.DrawCards(q,2));
(await this.PutBack(q,1,Skill.GeQiang));
}
if(q.Seat===it.Seat&&q.Is(Role.LiuJie)&&t.Hand.length>0&&(await this.Want(q,Skill.KaoWen,"抽取"+$s(t.Name)+"的 1 張手牌？",t.Seat))){(await this.Steal(q,t,Skill.KaoWen));}
if(q.Seat!==it.Seat&&q!==t&&q.Is(Role.Holmes)){
if(it.Known!=null){$C.setAdd(it.Known,q.Seat);}
(await this.Show(q,Skill.ZhenXiang,(-1)));
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Reveal;$o1.Seat=q.Seat;$o1.Target=it.Seat;$o1.Card=c;$o1.Skill=Skill.ZhenXiang;}),[q.Seat]));
}
if(q===t){(await this.OfferFlipDraw(t));}
}
let hit=t.Identity===c.ProbeFaction;
if(t.Is(Role.LaoGui)){hit=(await this.ChooseProbeResult(t,c,hit));}
let rec=$init(new ProbeRecord(),$o1=>{$o1.No=$L.Sum(this.P,((x)=>x.Probes.length))+1;$o1.Round=this.round;$o1.By=it.Seat;$o1.Card=c;$o1.Guess=c.ProbeFaction;$o1.Unsure=t.Is(Role.LaoGui);$o1.Text=hit?null:c.ProbeText;$o1.Result=!hit?ProbeResult.Claim:c.ProbeEffect===ProbeEffect.Draw?ProbeResult.Draw:ProbeResult.Discard;$o1.Seen=it.Known==null?[]:$L.ToList(it.Known);});
t.Probes.push(rec);
e.Type=Ev.ProbeResult;
e.Flag=hit;
if(!hit){
e.Text=c.ProbeText;
(await this.Emit(e));
}
else {if(c.ProbeEffect===ProbeEffect.Draw){
e.Count=1;
(await this.Emit(e));
rec.Drew=(await this.DrawCards(t,1)).length;
}
else {
e.Count=(-1);
if(t.Hand.length>0){
let d=(await this.PickCards(t,t.Hand,1,1,Skill.None,"你被試探猜中，請選擇 1 張手牌棄掉",true))[0];
$C.remove(t.Hand,d);
this.discard.push(d);
e.Card=d;
rec.Lost=d;
}
(await this.Emit(e));
}}
(await this.AfterProbe(this.P[it.Seat],t,hit));
}
 async ResolveChaos(it,e){
this.discard.push(it.Card);
let alive=[];
for(let i=0;i<this.P.length;i++){
let s=(it.Seat+i)%this.P.length;
if(this.P[s].Alive){alive.push(s);}
}
let pool=[];
for(let s of $it(alive)){
let c=(await this.Pop());
if(c==null){break;}
pool.push(c);
this.limbo.push(c);
}
e.Type=Ev.ChaosStart;
e.Count=pool.length;
(await this.Emit(e));
for(let s of $it(alive)){
if(pool.length===0){break;}
if(!this.P[s].Alive){continue;}
let c=pool[this.rng.Next(pool.length)];
$C.remove(pool,c);
$C.remove(this.limbo,c);
(await this.Gain(this.P[s],c,it.Seat,(-1),false));
}
for(let c of $it(pool)){
$C.remove(this.limbo,c);
this.discard.push(c);
}
}
 Next(s,dir){
return (s+dir+this.P.length)%this.P.length;
}
 Others(s){
return $L.ToList($L.Select($L.Where(this.P,((x)=>x.Alive&&x.Seat!==s)),((x)=>x.Seat)));
}
 Number(l){
for(let i=0;i<l.length;i++){l[i].Id=i;}
return l;
}
 YesNo(){
return this.Number([$init(new Option(),$o1=>{$o1.Kind=OptKind.Yes;}),$init(new Option(),$o1=>{$o1.Kind=OptKind.No;})]);
}
 Shuffle(l){
for(let i=l.length-1;i>0;i--){
let j=this.rng.Next(i+1);
let t=l[i];
l[i]=l[j];
l[j]=t;
}
}
 SeeTransit(){
return this.transit.FaceUp?null:this.transit.Known;
}
 async Emit(e,visibleTo=null){
(await this.io.Emit(e,visibleTo));
this.CheckWin();
}
 async ReadDoc(p,c){
if(c.Func!==Func.Doc||!p.Alive){return;}
let none=c.Color===CardColor.Red?Faction.Lurker:c.Color===CardColor.Blue?Faction.Bureau:Faction.Bystander;
let draw=p.Identity!==none;
p.Probes.push($init(new ProbeRecord(),$o1=>{$o1.No=$L.Sum(this.P,((x)=>x.Probes.length))+1;$o1.Round=this.round;$o1.By=(-1);$o1.Doc=true;$o1.Card=c;$o1.Guess=none;$o1.Result=draw?ProbeResult.Claim:ProbeResult.Draw;}));
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.DocRead;$o1.Seat=p.Seat;$o1.Card=c;$o1.Flag=draw;})));
if(draw){(await this.DrawCards(p,1));}
}
 async AskOne(seat,k,o,timeout,text,sk=0,about=-1){
let d=(await this.io.Ask([$init(new Ask(),$o1=>{$o1.Id=++this.askId;$o1.Seat=seat;$o1.Kind=k;$o1.Options=o;$o1.Timeout=timeout;$o1.Text=text;$o1.Skill=sk;$o1.About=about;$o1.AtMe=this.transit!=null&&this.transit.At===seat;})]));
let a;
return $C.tryGet(d,seat,{get v(){return a;},set v($){a=$;}},null)?a:$init(new Answer(),$o1=>{$o1.OptionId=(-1);});
}
 static Valid(q,a){
if(q.Kind===AskKind.Pick){return a.Picks!=null&&a.Picks.length>=q.Min&&a.Picks.length<=q.Max&&$L.Count($L.Distinct(a.Picks))===a.Picks.length&&$L.All(a.Picks,((x)=>x>=0&&x<q.Options.length));}
if(a.OptionId===(-1)){return q.Kind===AskKind.Respond||q.Kind===AskKind.Skill;}
let o=$L.FirstOrDefault(q.Options,((x)=>x.Id===a.OptionId));
if(o==null){return false;}
return o.Targets==null||$C.has(o.Targets,a.Target);
}
 ViewFor(me){
let v=$init(new PlayerView(),$o1=>{$o1.Me=me;$o1.Identity=this.P[me].Identity;$o1.Hand=$L.ToList(this.P[me].Hand);$o1.DeckCount=this.deck.length;$o1.DiscardCount=this.discard.length;$o1.Turn=this.turn;$o1.Sent=this.sent;$o1.Over=this.over;$o1.Started=this.started;$o1.UseRoles=this.useRoles;$o1.Mix=this.mix;$o1.Setup=[this.setup.Lurker,this.setup.Bureau,this.setup.Bystander];$o1.Seats=[];$o1.Stack=[];});
for(let p of $it(this.P)){
let open=p.Revealed||this.over||p.Seat===me,know=open||p.KnownTo.has(me);
v.Seats.push($init(new SeatView(),$o1=>{$o1.Name=p.Name;$o1.Kind=p.Kind;$o1.Level=p.Level;$o1.HandCount=p.Hand.length;$o1.Intel=$L.ToList(p.Intel);$o1.Alive=p.Alive;$o1.Killed=p.Killed;$o1.Locked=this.locked.has(p.Seat);$o1.Lured=this.Skips(p.Seat);$o1.Joined=p.Joined;$o1.Connected=p.Connected;$o1.Auto=p.Auto;$o1.Identity=this.started&&know?p.Identity:(-1);$o1.Armored=p.Armored;$o1.Secret=!p.Joined&&know&&!p.Revealed&&!this.over;$o1.Role=p.RoleKnown||this.over||p.Seat===me?p.Role:Role.None;$o1.RoleUp=p.RoleUp;$o1.RoleKnown=p.RoleKnown||this.over;$o1.Spent=p.RoleKnown||this.over||p.Seat===me?this.SpentSkills(p):null;$o1.Probes=$L.ToList($L.Where(p.Probes,((r)=>r.Doc||r.By===me||p.Seat===me||r.Seen!=null&&$C.has(r.Seen,me))));}));
}
for(let i of $it($L.Where(this.stack,((x)=>!x.Cancelled)))){v.Stack.push($init(new StackView(),$o1=>{$o1.Id=i.Id;$o1.No=this.stack.indexOf(i)+1;$o1.Seat=i.Seat;$o1.Target=i.Target;$o1.Func=i.As;$o1.Skill=i.Skill;$o1.Card=i.Known==null||i.Known.has(me)?i.Card:null;}));}
if(this.transit!=null){v.Transit=$init(new TransitView(),$o1=>{$o1.Back=this.transit.Back;$o1.Passing=this.phase===Engine_Stage.Declare&&this.transit.Taker<0;$o1.Bound=this.transit.Must>=0?this.transit.Must:this.transit.Back||this.transit.Refused?this.transit.Sender:(-1);$o1.Sender=this.transit.Sender;$o1.At=this.transit.At;$o1.Target=this.transit.Target;$o1.Dir=this.transit.Dir;$o1.Trans=this.transit.Mode;$o1.FaceUp=this.transit.FaceUp;$o1.Card=this.transit.FaceUp||this.transit.Known.has(me)?this.transit.Card:null;});}
return v;
}
 CardsBalanced(){
let all=$L.ToList($L.Select($L.Concat($L.Concat($L.Concat($L.Concat($L.Concat($L.Concat(this.deck,this.discard),this.removed),this.limbo),$L.SelectMany(this.P,((p)=>$L.Concat(p.Hand,p.Intel)))),$L.Select($L.Where(this.stack,((x)=>!x.Cancelled&&x.Card!=null)),((x)=>x.Card))),this.transit!=null?[this.transit.Card]:$arr(0,null)),((c)=>c.Id)));
return all.length===$L.Count($L.Distinct(all))&&all.length===this.total;
}
 static Woman(p){
return p.Role!==Role.None&&p.RoleUp&&Roles.Get(p.Role).Female;
}
 static Man(p){
return p.Role!==Role.None&&p.RoleUp&&Roles.Get(p.Role).Male;
}
 joinAsked=false;
 get CanJoin(){
return this.setup.Bystander===1&&(this.setup.Players===5||this.setup.Players===7);
}
 async OfferJoin(dead){
if(this.NoSwap){return;}
let p=$L.FirstOrDefault(this.P,((x)=>x.Alive&&x.Identity===Faction.Bystander));
if(p==null){return;}
let f=Names.Of$3(dead.Identity),goal=dead.Identity===Faction.Lurker?"紅色":"藍色";
if((await this.AskOne(p.Seat,AskKind.Skill,this.YesNo(),0,$s(dead.Name)+"（"+$s(f)+"）死亡了。要放棄機密任務、加入"+$s(f)+"嗎？加入後改成集滿 3 張"+$s(goal)+"情報獲勝，而且所有人都會知道",Skill.None,dead.Seat)).OptionId!==0){return;}
p.Identity=dead.Identity;
p.Joined=true;
p.KnownTo.clear();
for(let x of $it(this.P)){if(x!==p){$C.setAdd(p.KnownTo,x.Seat);}}
for(let r of $it(p.Probes)){r.Old=true;}
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Join;$o1.Seat=p.Seat;$o1.Target=dead.Seat;$o1.Factions=[p.Identity];})));
}
 Reached(seat){
let p=this.P[seat];
let red=p.Num(CardColor.Red),blue=p.Num(CardColor.Blue);
if(p.Identity===Faction.Lurker){return red>=3;}
if(p.Identity===Faction.Bureau){return blue>=3;}
if(p.Identity!==Faction.Bystander){return false;}
switch(p.Role){
case Role.Coder:case Role.EMei:case Role.DaiLi:
return blue>=3;
case Role.LaoQiang:case Role.Chief:case Role.Holmes:
return red>=3;
case Role.HuangQue:case Role.DaoFeng:case Role.XiaoMaGe:
return $L.Any(this.P,((x)=>x.Killed&&x.Identity===Faction.Lurker))&&$L.Any(this.P,((x)=>x.Killed&&x.Identity===Faction.Bureau));
case Role.ShanLing:
return p.KilledClean;
case Role.BlackRose:
return p.KilledRich;
case Role.Killer:
return p.KilledLater;
case Role.Beret:case Role.LaoJin:
return $L.Count(p.Hand,((c)=>c.Color===CardColor.Red))>=3&&$L.Count(p.Hand,((c)=>c.Color===CardColor.Blue))>=3;
case Role.SteelK:
return $L.Count(p.Hand,((c)=>c.Func===Func.Expose))>=4;
case Role.XiaoBai:
return p.FirstDeath||this.Gone(Faction.Lurker)||this.Gone(Faction.Bureau);
case Role.QiBai:
return red+blue>=5;
case Role.LiuJie:
return p.Intel.length>=6;
case Role.JiuJiu:
return p.Hand.length>=10;
default:
return false;
}
}
 Gone(f){
return $L.Any(this.P,((x)=>x.Identity===f))&&$L.All(this.P,((x)=>x.Identity!==f||!x.Alive));
}
 DeathMission(p){
if(p.Identity!==Faction.Bystander){return;}
let done=p.Role===Role.LaoGui&&$L.Count(p.Hand,((c)=>c.Color===CardColor.Red))>=3||p.Role===Role.XiaoBai&&this.Reached(p.Seat)||p.Role===Role.FuPing&&p.LaterDeath;
p.DeathWin=done;
}
 async WinnersOf(w,also,thief){
thief.v=(-1);
let ways=$L.ToList($L.Select(this.P,((p)=>WinWay.None)));
if(w<0){return ways;}
let viper=$L.FirstOrDefault(this.P,((x)=>x.Alive&&x.Seat!==w&&x.Identity===Faction.Bystander&&x.Role===Role.Viper));
if(viper!=null&&$L.All(this.P,((x)=>!x.Killed))){
thief.v=viper.Seat;
ways[thief.v]=WinWay.Mission;
return ways;
}
let main=[w];
$C.addRange(main,also);
let team=$L.Count(this.P,((p)=>p.Alive))>1;
for(let s of $it(main)){
let last=!this.P[s].DeathWin&&!this.Reached(s);
if(this.P[s].Identity===Faction.Bystander){
ways[s]=last?WinWay.Last:WinWay.Mission;
continue;
}
if(last&&team){
for(let p of $it($L.Where(this.P,((x)=>x.Identity===this.P[s].Identity)))){ways[p.Seat]=p.Alive?WinWay.Wipe:WinWay.MateWipe;}
continue;
}
for(let p of $it($L.Where(this.P,((x)=>x.Identity===this.P[s].Identity)))){ways[p.Seat]=p.Seat===s?(last?WinWay.Last:WinWay.Faction):last?WinWay.MateLast:WinWay.MateFaction;}
}
for(let p of $it($L.Where(this.P,((x)=>x.Alive&&ways[x.Seat]===WinWay.None&&x.Identity===Faction.Bystander)))){if(p.Role===Role.Beauty&&p.Num(CardColor.Black)<=1&&$L.Any(main,((s)=>Engine.Man(this.P[s])))||p.Role===Role.Tuxedo&&$L.Any(main,((s)=>Engine.Woman(this.P[s])))){ways[p.Seat]=WinWay.Shared;}}
for(let s of $it($L.Where(main,((x)=>this.P[x].Is(Role.QiBai))))){
let t=$L.ToList($L.Where(this.Others(s),((x)=>ways[x]===WinWay.None&&Engine.Woman(this.P[x]))));
if(t.length>0){
(await this.Show(this.P[s],Skill.FengDu,(-1)));
ways[(await this.AskTarget(s,t,Skill.FengDu,"風度：選擇一位女性一同勝利"))]=WinWay.Escort;
}
}
return ways;
}
 AddLockSkills(p,l){
let t=this.LockTargets(p);
if(t.length===0){return;}
let mine=p.Seat===this.turn;
if(p.Is(Role.QiBai)&&!p.LimitUsed){for(let c of $it($L.Where(p.Hand,((x)=>x.Trans===Trans.Direct&&x.Func!==Func.Lock)))){l.push($init(new Option(),$o1=>{$o1.Kind=OptKind.Play;$o1.CardId=c.Id;$o1.Func=Func.Lock;$o1.Skill=Skill.BianZhuang;$o1.Targets=t;}));}}
if(!mine){return;}
if(p.Is(Role.Killer)){for(let c of $it($L.Where(p.Hand,((x)=>x.Func!==Func.Lock&&(this.cold||x.Trans===Trans.Cipher))))){l.push($init(new Option(),$o1=>{$o1.Kind=OptKind.Play;$o1.CardId=c.Id;$o1.Func=Func.Lock;$o1.Skill=this.cold?Skill.LengXue:Skill.YuMou;$o1.Targets=t;}));}}
if(p.Is(Role.Beret)){for(let c of $it($L.Where(p.Hand,((x)=>x.Has(CardColor.Black)&&x.Func!==Func.Lock)))){l.push($init(new Option(),$o1=>{$o1.Kind=OptKind.Play;$o1.CardId=c.Id;$o1.Func=Func.Lock;$o1.Skill=Skill.HuanRi;$o1.Targets=t;}));}}
}
 AddTurnSkills(p,l){
if(p.Role===Role.None){return;}
if(p.Is(Role.Killer)&&!p.LimitUsed&&!this.sent){Engine.AddSkill(l,Skill.LengXue,null);}
}
 AddDirectSkill(p,c,l){
if(p.LimitUsed||!c.Has(CardColor.Black)||!p.Is(Role.DaoFeng)&&!p.Is(Role.BlackRose)){return;}
let t=this.Others(p.Seat);
if(t.length>0){l.push($init(new Option(),$o1=>{$o1.Kind=OptKind.Send;$o1.CardId=c.Id;$o1.Func=c.Func;$o1.Skill=p.Role===Role.DaoFeng?Skill.ShaYi:Skill.HeiWen;$o1.Targets=t;}));}
}
 AddAnyCard(p,l,st){
if(!p.Is(Role.Perfume)||p.LimitUsed||p.Intel.length===0){return;}
for(let f of $it([Func.Lock,Func.Lure,Func.Intercept,Func.Swap,Func.Transfer,Func.Decode,Func.Burn,Func.Expose,Func.Chaos,Func.Gamble,Func.Weigh,Func.Reinforce])){
let t;
if(this.CanPlay(p,f,st,{get v(){return t;},set v($){t=$;}})){l.push($init(new Option(),$o1=>{$o1.Kind=OptKind.Skill;$o1.Func=f;$o1.Skill=Skill.JiZhi;$o1.Targets=t;}));}
}
}
 AddAnytimeSkills(p,l){
let withIntel=$L.ToList($L.Where(this.Others(p.Seat),((s)=>this.P[s].Intel.length>0)));
if(!p.RoleUp){switch(p.Role){
case Role.ShanLing:
Engine.AddSkill(l,Skill.JuJi,withIntel);
break;
case Role.FuPing:
Engine.AddSkill(l,Skill.XianJi,$L.ToList($L.Where(this.Others(p.Seat),((s)=>this.P[s].Hand.length>0))));
break;
case Role.HuangQue:
Engine.AddSkill(l,Skill.FuJi,withIntel);
break;
case Role.BlackRose:
Engine.AddSkill(l,Skill.XueRan,this.Others(p.Seat));
break;
}}
if(p.Is(Role.Beauty)&&p.Seat===this.turn&&!p.Revealed&&this.BurnTargets().length>0&&!this.Pending(p,Skill.AiQing)){Engine.AddSkill(l,Skill.AiQing,null);}
if(p.Is(Role.LaoQiang)){Engine.AddSkill(l,Skill.HeMou,this.Others(p.Seat));}
if(p.Is(Role.XiaoBai)&&p.Hand.length>=4){Engine.AddSkill(l,Skill.ShouMai,withIntel);}
if(p.LimitUsed||!p.RoleUp){return;}
let good=$L.Count(p.Intel,((c)=>c.Color!==CardColor.Black));
switch(p.Role){
case Role.ShanLing:
Engine.AddSkill(l,Skill.DianShe,$L.ToList($L.Select($L.Where(this.P,((x)=>x.Alive&&x.Intel.length>0)),((x)=>x.Seat))));
break;
case Role.Viper:
if(p.Seat===this.turn||p.Num(CardColor.Black)>0||this.stack.length>0){Engine.AddSkill(l,Skill.HeJin,null);}
break;
case Role.LaoGui:
if($L.Any(p.Hand,((c)=>c.Has(CardColor.Black)))){Engine.AddSkill(l,Skill.XiSheng,null);}
break;
case Role.LaoQiang:
if(!p.Revealed){Engine.AddSkill(l,Skill.TanPai,$L.ToList($L.Where(this.Others(p.Seat),((s)=>!this.P[s].Revealed))));}
break;
case Role.LaoJin:
if(this.swift!==p.Seat&&p.Hand.length>0){Engine.AddSkill(l,Skill.TianYi,null);}
break;
case Role.JiuJiu:
if(good>0){Engine.AddSkill(l,Skill.GuiJi,null);}
break;
case Role.XiaoBai:
if(good>=2){Engine.AddSkill(l,Skill.ChuMai,withIntel);}
break;
case Role.Beauty:
if((this.sent||p.Seat!==this.turn)&&p.Num(CardColor.Black)>0){Engine.AddSkill(l,Skill.ChouHen,$L.ToList($L.Where(this.Others(p.Seat),((s)=>Engine.Man(this.P[s])))));}
break;
}
}
 AddResponseSkills(p,l,declare,atMe){
if(this.transit!=null&&this.transit.Sender===p.Seat&&!this.encrypted&&!this.transit.Back&&p.Is(Role.Coder)&&!p.LimitUsed&&this.phase!==Engine_Stage.End){Engine.AddSkill(l,Skill.JiaMi,null);}
if(declare&&p.Is(Role.HuangQue)&&!p.LimitUsed&&p.Seat!==this.turn){Engine.AddSkill(l,Skill.TangLang,this.LockTargets(p));}
if(declare&&p.Is(Role.Viper)){Engine.AddSkill(l,Skill.ShengDong,this.LureTargets(p));}
if(declare&&p.Role===Role.EMei&&!p.RoleUp&&p.Seat!==this.turn&&!this.Skips(p.Seat)){Engine.AddSkill(l,Skill.JieShang,null);}
if(declare&&p.Role===Role.Coder&&!p.RoleUp){Engine.AddSkill(l,Skill.SuYi,null);}
if(declare&&p.Is(Role.Holmes)&&this.transit.Mode===Trans.Cipher&&!this.transit.FaceUp&&!this.Pending(p,Skill.JieLu)&&p.Hand.length>0){Engine.AddSkill(l,Skill.JieLu,null);}
if(atMe&&p.Is(Role.Chief)&&!this.transit.Swapped){Engine.AddSkill(l,Skill.TouLong,null);}
if(p.Role===Role.SteelK&&!p.RoleUp){
let t=$L.ToList($L.Reverse($L.Select($L.Where(this.stack,((x)=>x.ExposableBy(true)&&x.Seat!==p.Seat)),((x)=>x.Id))));
if(t.length>0){l.push($init(new Option(),$o1=>{$o1.Kind=OptKind.Skill;$o1.Func=Func.Expose;$o1.Skill=Skill.JingJue;$o1.Targets=t;}));}
}
if(p.Is(Role.SteelK)&&!p.LimitUsed){
let t=$L.ToList($L.Reverse($L.Select($L.Where(this.stack,((x)=>!x.Cancelled&&x.As===Func.Expose&&x.Skill===Skill.None&&x.Card!=null&&x.Seat!==p.Seat)),((x)=>x.Id))));
if(t.length>0){l.push($init(new Option(),$o1=>{$o1.Kind=OptKind.Skill;$o1.Func=Func.Expose;$o1.Skill=Skill.FanJi;$o1.Targets=t;}));}
}
}
 Pending(p,s){
return $L.Any(this.stack,((x)=>!x.Cancelled&&x.Seat===p.Seat&&x.Skill===s));
}
 static AddSkill(l,s,t){
if(t==null||t.length>0){l.push($init(new Option(),$o1=>{$o1.Kind=OptKind.Skill;$o1.Func=Func.None;$o1.Skill=s;$o1.Targets=t;}));}
}
 async Activate(p,o,target){
if(o.Targets==null){target=(-1);}
if(o.Kind===OptKind.Play){
let c=$L.First(p.Hand,((x)=>x.Id===o.CardId));
$C.remove(p.Hand,c);
if(o.Skill===Skill.BianZhuang){p.LimitUsed=true;}
(await this.Push(p.Seat,c,o.Func,o.Skill,target,o.Skill===Skill.BianZhuang||this.cold&&o.Func===Func.Lock&&p.Is(Role.Killer)));
if(o.Func===Func.Lock&&o.Skill===Skill.None&&p.Is(Role.QiBai)&&p.Seat!==this.turn){(await this.Show(p,Skill.MinRui,target));}
return true;
}
if(Roles.IsLimit(o.Skill)){p.LimitUsed=true;}
{let use,pain,mineC,give;switch(o.Skill){
case Skill.SuYi:
(await this.Show(p,o.Skill,(-1)));
(await this.Flip(p,true));
$C.setAdd(this.transit.Known,p.Seat);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Decoded;$o1.Seat=p.Seat;$o1.Skill=o.Skill;$o1.Func=Func.Decode;$o1.Card=this.transit.Card;}),this.SeeTransit()));
(await this.DrawCards(p,1));
return false;
case Skill.ShengDong:
(await this.Flip(p,false));
(await this.Push(p.Seat,null,Func.Lure,o.Skill,target,false));
return true;
case Skill.JingJue:
(await this.Flip(p,true));
(await this.Push(p.Seat,null,Func.Expose,o.Skill,target,false));
return true;
case Skill.JieShang:
(await this.Flip(p,true));
(await this.Push(p.Seat,null,Func.Intercept,o.Skill,(-1),true));
return true;
case Skill.TangLang:
(await this.Push(p.Seat,null,Func.Lock,o.Skill,target,true));
return true;
case Skill.FanJi:
(await this.Push(p.Seat,null,Func.Expose,o.Skill,target,true));
return true;
case Skill.JiZhi:
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Skill;$o1.Seat=p.Seat;$o1.Target=target;$o1.Skill=o.Skill;$o1.Func=o.Func;$o1.Role=p.Role;})));
use=(await this.PickCards(p,p.Intel,1,1,o.Skill,"急中生智：選擇自己面前的 1 張情報，當作【"+$s(Names.Of$4(o.Func))+"】使用",false,p.Seat))[0];
$C.remove(p.Intel,use);
(await this.Push(p.Seat,use,o.Func,o.Skill,target,false));
return true;
case Skill.JiaMi:
(await this.Show(p,o.Skill,(-1)));
this.encrypted=true;
return false;
case Skill.TianYi:
(await this.Show(p,o.Skill,(-1)));
this.swift=p.Seat;
return false;
case Skill.LengXue:
(await this.Show(p,o.Skill,(-1)));
this.cold=true;
return false;
case Skill.HeJin:
(await this.Show(p,o.Skill,(-1)));
p.Armored=true;
return false;
case Skill.XiSheng:
(await this.Show(p,o.Skill,(-1)));
pain=(await this.PickCards(p,$L.ToList($L.Where(p.Hand,((c)=>c.Has(CardColor.Black)))),1,1,o.Skill,"犧牲：選擇放到自己面前的黑色手牌",true))[0];
$C.remove(p.Hand,pain);
(await this.Gain(p,pain,p.Seat,p.Seat,false,1));
return false;
case Skill.TanPai:
(await this.Show(p,o.Skill,target));
(await this.Unmask(p));
(await this.Unmask(this.P[target]));
p.Unmasked=this.P[target].Unmasked=false;
return false;
case Skill.GuiJi:
(await this.Show(p,o.Skill,(-1)));
mineC=(await this.PickCards(p,$L.ToList($L.Where(p.Intel,((c)=>c.Color!==CardColor.Black))),1,1,o.Skill,"詭計：選擇收回手牌的情報",false,p.Seat))[0];
(await this.ToHand(p,p,mineC,o.Skill));
return false;
case Skill.TouLong:
this.transit.Swapped=true;
$C.setAdd(this.turnUsed,o.Skill);
break;
case Skill.JieLu:
(await this.Throw(p,p.Hand,o.Skill,"揭露：選擇 1 張手牌棄掉"));
break;
case Skill.HeMou:
(await this.Flip(p,false));
break;
case Skill.DianShe:
(await this.Show(p,o.Skill,target));
break;
case Skill.ChuMai:
(await this.Show(p,o.Skill,target));
(await this.MoveIntel(p,(await this.PickCards(p,$L.ToList($L.Where(p.Intel,((c)=>c.Color!==CardColor.Black))),2,2,o.Skill,"出賣：選擇棄掉自己面前的 2 張紅藍情報",false,p.Seat)),false,o.Skill));
break;
case Skill.ChouHen:
(await this.Show(p,o.Skill,target));
if(p.Hand.length>0){(await this.DropHand(p,o.Skill));}
break;
case Skill.AiQing:
(await this.Unmask(p));
break;
case Skill.ShouMai:
give=(await this.PickCards(p,p.Hand,4,4,o.Skill,"收買：選擇 4 張手牌交給"+$s(this.P[target].Name),true));
for(let c of $it(give)){
$C.remove(p.Hand,c);
this.P[target].Hand.push(c);
}
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Shift;$o1.Seat=p.Seat;$o1.Target=target;$o1.From=Zone.Hand;$o1.To=Zone.Hand;$o1.Count=4;$o1.Cards=give;$o1.Skill=o.Skill;}),[p.Seat,target]));
break;
default:
(await this.Flip(p,true));
break;
}}
(await this.Push(p.Seat,null,Func.None,o.Skill,target,true));
return true;
}
 async ResolveSkill(it){
let p=this.P[it.Seat];
let t=it.Target>=0?this.P[it.Target]:null;
if(!Roles.IsLimit(it.Skill)){(await this.Show(p,it.Skill,it.Target));}
{let dark,cost,sold,hate,all,n,top1,top2,dark2,got;switch(it.Skill){
case Skill.HeMou:
$C.setAdd(p.KnownTo,t.Seat);
$C.setAdd(t.KnownTo,p.Seat);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Peek;$o1.Seat=p.Seat;$o1.Target=t.Seat;$o1.Factions=[p.Identity,t.Identity];}),[p.Seat,t.Seat]));
dark=$L.ToList($L.Where(p.Hand,((c)=>c.Has(CardColor.Black))));
if(!t.RoleUp||t.Role===Role.None||!Roles.Get(t.Role).Hidden||dark.length===0||(await this.AskOne(p.Seat,AskKind.Skill,this.YesNo(),1,"合謀：放 1 張黑色手牌到自己面前，把"+$s(t.Name)+"的角色也蓋伏？",Skill.HeMou,t.Seat)).OptionId!==0){break;}
cost=(await this.PickCards(p,dark,1,1,it.Skill,"合謀：選擇放到自己面前的黑色手牌",true))[0];
$C.remove(p.Hand,cost);
(await this.Gain(p,cost,p.Seat,p.Seat,false));
if(t.Alive&&t.RoleUp){(await this.Flip(t,false));}
break;
case Skill.DianShe:
if(t.Intel.length===0){break;}
(await this.BurnCard(p,t,(await this.PickCards(p,t.Intel,1,1,it.Skill,"點射：選擇要燒毀的情報",false,t.Seat))[0],it.Skill));
break;
case Skill.ChuMai:
if(t.Intel.length===0){break;}
sold=(await this.PickCards(p,t.Intel,1,1,it.Skill,"出賣：選擇要獲得的情報",false,t.Seat))[0];
$C.remove(t.Intel,sold);
(await this.Gain(p,sold,(-1),t.Seat,false));
break;
case Skill.ChouHen:
hate=(await this.PickBlack(p,p,it.Skill,"仇恨：選擇要移給"+$s(t.Name)+"的黑色情報"));
if(hate==null){break;}
$C.remove(p.Intel,hate);
(await this.Gain(t,hate,p.Seat,p.Seat,false));
break;
case Skill.FuJi:
if(t.Intel.length===0){break;}
(await this.MoveIntel(t,(await this.PickCards(p,t.Intel,1,1,it.Skill,"選擇 1 張情報放回牌庫頂",false,t.Seat)),true,it.Skill));
break;
case Skill.JuJi:
if(t.Intel.length===0){break;}
(await this.MoveIntel(t,(await this.PickCards(p,t.Intel,1,Math.min(3,t.Intel.length),it.Skill,"選擇最多 3 張情報棄置",false,t.Seat)),false,it.Skill));
break;
case Skill.AiQing:
all=$L.ToList($L.SelectMany($L.Where(this.P,((x)=>x.Alive)),((x)=>$L.Where(x.Intel,((c)=>c.Has(CardColor.Black))))));
if(all.length===0){break;}
n=Math.min(3,all.length);
for(let c of $it((await this.PickCards(p,all,1,n,it.Skill,"選擇要燒毀的黑色情報（最多 "+n+" 張）",false)))){(await this.BurnCard(p,$L.First(this.P,((x)=>$C.has(x.Intel,c))),c,it.Skill));}
break;
case Skill.XueRan:
top1=(await this.Pop());top2=(await this.Pop());
dark2=false;
for(let c of $it([top2,top1])){if(c!=null){this.deck.push(c);}}
for(let c of $it([top1,top2])){if(c!=null){
dark2|=c.Has(CardColor.Black);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Reveal;$o1.Seat=p.Seat;$o1.Card=c;$o1.Skill=it.Skill;})));
}}
(await this.PlaceTogether(p,t,dark2?3:1,it.Skill));
break;
case Skill.XianJi:
for(let i=0;i<3&&t.Hand.length>0;i++){(await this.Steal(p,t,it.Skill));}
(await this.DrawCards(t,1));
break;
case Skill.TouLong:
(await this.SwapTransit(p));
break;
case Skill.JieLu:
if(this.transit==null){break;}
this.transit.FaceUp=true;
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Unveil;$o1.Seat=p.Seat;$o1.Card=this.transit.Card;$o1.Skill=it.Skill;})));
if(this.transit.Card.Has(CardColor.Black)){(await this.DrawCards(p,2));}
break;
case Skill.ShouMai:
if(t.Intel.length===0){break;}
got=(await this.PickCards(p,t.Intel,1,1,it.Skill,"選擇要獲得的情報",false,t.Seat))[0];
$C.remove(t.Intel,got);
(await this.Gain(p,got,(-1),t.Seat,false));
break;
}}
}
 async SwapTransit(p){
let c=(await this.Pop());
if(c==null||this.transit==null){return;}
this.deck.push(c);
let at=this.deck.length-1,n=Math.min(5,this.deck.length);
let pick=n>1&&(await this.WantLimit(p,Skill.ZaoBi,"先看牌庫頂 "+n+" 張，挑 1 張來調換？",(-1)));
if(pick){
let top=$L.ToList($L.Select($L.Range(1,n),((i)=>this.deck[this.deck.length-i])));
c=(await this.PickCards(p,top,1,1,Skill.ZaoBi,"鑿壁偷光：選擇要換過來的牌（最左邊是牌庫頂）",false,(-1)))[0];
at=this.deck.indexOf(c);
}
this.deck.splice(at,1);
this.deck.push(this.transit.Card);
this.transit.Card=c;
this.transit.Known.clear();
if(pick){$C.setAdd(this.transit.Known,p.Seat);}
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Swap;$o1.Seat=p.Seat;$o1.Card=c;$o1.Skill=Skill.TouLong;}),this.SeeTransit()));
}
 SpentSkills(p){
let l=[];
if(p.Flipped){switch(p.Role){
case Role.LaoGui:case Role.LaoQiang:
l.push(Skill.JiuJi);
break;
case Role.Coder:
l.push(Skill.SuYi);
break;
case Role.HuangQue:
l.push(Skill.FuJi);
break;
case Role.ShanLing:
l.push(Skill.JuJi);
break;
case Role.BlackRose:
l.push(Skill.XueRan);
break;
case Role.EMei:
l.push(Skill.JieShang);
break;
case Role.LaoJin:
l.push(Skill.QiZu);
break;
case Role.FuPing:
l.push(Skill.XianJi);
break;
case Role.SteelK:
l.push(Skill.JingJue);
break;
case Role.Viper:
l.push(Skill.WuXian);
break;
}}
if(p.Role===Role.Viper&&!p.RoleUp){l.push(Skill.ShengDong);}
if((p.Unmasked||p.Revealed&&p.Alive)&&(p.Role===Role.Beauty||p.Role===Role.Tuxedo)){l.push(p.Role===Role.Beauty?Skill.AiQing:Skill.JiuMei);}
if(p.Role===Role.DaoFeng&&this.turnUsed.has(Skill.LiangJian)){l.push(Skill.LiangJian);}
if(p.Role===Role.Chief&&this.turnUsed.has(Skill.TouLong)){l.push(Skill.TouLong);}
if(p.LimitUsed||p.Role===Role.LaoQiang&&p.Revealed&&p.Alive){l.push(Roles.Limit(p.Role));}
return l;
}
 async DrawPhase(p){
if(p.Is(Role.Beauty)){
(await this.Show(p,Skill.JingMing,(-1)));
(await this.DrawCards(p,3,true));
}
else {(await this.DrawCards(p,2,true));}
}
 async OfferFlipDraw(t){
if(!t.Alive||t.RoleUp||t.Role!==Role.LaoGui&&t.Role!==Role.LaoQiang){return;}
if(!(await this.Want(t,Skill.JiuJi,"翻開角色並抽 2 張牌？",(-1)))){return;}
(await this.Flip(t,true));
(await this.DrawCards(t,2));
}
 async ChooseProbeResult(t,c,truth){
let a=(await this.AskOne(t.Seat,AskKind.Skill,this.YesNo(),1,"城府：對方猜你是"+$s(Names.Of$3(c.ProbeFaction))+"。要"+$s((c.ProbeEffect===ProbeEffect.Draw?"抽 1 張牌":"棄 1 張手牌"))+"嗎？（否＝宣稱「"+$s(c.ProbeText)+"」）",Skill.ChengFu));
return a.OptionId<0?truth:a.OptionId===0;
}
 async AfterLock(p){
if(!p.Is(Role.QiBai)||this.deck.length+this.discard.length<3){return;}
(await this.Show(p,Skill.LianDong,(-1)));
(await this.DrawCards(p,3));
(await this.GiveOne(p,Skill.LianDong,"聯動：選擇 1 張手牌分給另一位玩家"));
}
 async AfterDecode(){
for(let p of $it(this.InOrder(this.turn))){if(p.Is(Role.Coder)&&(await this.Want(p,Skill.DongXi,"蓋伏此角色？（之後可以再用速譯）",(-1)))){(await this.Flip(p,false));}}
}
 async AfterNegated(p){
if(!p.Alive||p.Role!==Role.LaoJin||p.RoleUp||this.deck.length+this.discard.length<6||!(await this.Want(p,Skill.QiZu,"翻開角色，抽 6 張牌再放回 2 張？",(-1)))){return;}
(await this.Flip(p,true));
this.hold=true;
(await this.DrawCards(p,6));
(await this.PutBack(p,2,Skill.QiZu));
this.hold=false;
this.CheckWin();
}
 async AfterProbe(user,t,hit){
if(hit&&user.Is(Role.LiuJie)&&t.Hand.length>0&&(await this.WantLimit(user,Skill.YanXing,"棄掉"+$s(t.Name)+"的全部手牌？",t.Seat))){(await this.DropHand(t,Skill.YanXing));}
if(hit&&user.Is(Role.DaiLi)&&!user.LimitUsed&&$L.Any(user.Hand,((c)=>c.Has(CardColor.Black)))&&(await this.WantLimit(user,Skill.DuoDuo,"在"+$s(t.Name)+"面前放置最多 2 張黑色情報？",t.Seat))){(await this.Place(user,[t.Seat],2,Skill.DuoDuo,null));}
}
 async AfterGood(p,from){
if(from<0||from===p.Seat){return;}
let s=this.P[from];
if(s.Is(Role.DaiLi)){(await this.Place(s,[p.Seat],1,Skill.XiaoLi,"放置 1 張黑色情報到"+$s(p.Name)+"面前？"));}
}
 async AfterFake(p,from){
if(p.Is(Role.Tuxedo)&&this.deck.length+this.discard.length>0&&(await this.Want(p,Skill.YingXiong,"抽 3 張牌，然後將其中 1 張放回牌庫頂？",(-1)))){(await this.PutBack(p,1,Skill.YingXiong,(await this.DrawCards(p,3))));}
(await this.OfferFuDi(p));
if(p.Is(Role.Holmes)&&p.Hand.length>0&&(await this.WantLimit(p,Skill.XiJie,"從手牌再放 1 張情報到自己面前？",(-1)))){
let more=(await this.PickCards(p,p.Hand,1,1,Skill.XiJie,"細節：選擇放到自己面前的手牌",true))[0];
$C.remove(p.Hand,more);
(await this.Gain(p,more,p.Seat,p.Seat,false));
}
if(p.Is(Role.XiaoMaGe)){(await this.Valor(p));}
if(from<0){return;}
let s=this.P[from];
if(p.Is(Role.JiuJiu)){(await this.StealAny(p,Skill.YangMou,true));}
if(s.Is(Role.Killer)){
(await this.Show(s,Skill.LianJi,p.Seat));
(await this.DrawCards(s,2));
(await this.Place(s,[p.Seat],1,Skill.LianJi,"連擊：再放置 1 張黑色情報到"+$s(p.Name)+"面前？"));
}
if(s.Is(Role.JiuJiu)){(await this.StealAny(s,Skill.YinMou,false));}
if(s.Is(Role.Beret)&&p.Alive&&p.Intel.length>0&&(await this.Want(s,Skill.TouTian,"將"+$s(p.Name)+"面前的 1 張情報收進手牌？",p.Seat))){(await this.ToHand(p,s,(await this.PickCards(s,p.Intel,1,1,Skill.TouTian,"偷天：選擇要收進手牌的情報",false,p.Seat))[0],Skill.TouTian));}
}
 async OfferFuDi(p){
let black=$L.ToList($L.Where(p.Hand,((c)=>c.Has(CardColor.Black))));
if(!p.Is(Role.LaoJin)||this.inFuDi||black.length===0||!(await this.Want(p,Skill.FuDi,"再放 1 張黑色情報到自己面前並蓋伏，然後在任意位玩家面前各放 1 張情報？",(-1)))){return;}
let own=(await this.PickCards(p,black,1,1,Skill.FuDi,"選擇放在自己面前的黑色手牌",true))[0];
this.inFuDi=true;
$C.remove(p.Hand,own);
(await this.Gain(p,own,p.Seat,p.Seat,false));
this.inFuDi=false;
if(!p.Alive){return;}
(await this.Flip(p,false));
let done=new Set([]);
while(p.Alive&&p.Hand.length>0){
let t=$L.ToList($L.Select($L.Where(this.P,((x)=>x.Alive&&!done.has(x.Seat))),((x)=>x.Seat)));
if(t.length===0){break;}
if((await this.AskOne(p.Seat,AskKind.Skill,this.YesNo(),0,"釜底抽薪："+$s((done.size===0?"要放置情報嗎？":"已放 "+done.size+" 人，要再放給另一人嗎？")),Skill.FuDi)).OptionId!==0){break;}
$C.setAdd(done,(await this.PlaceAny(p,p.Hand,t,Skill.FuDi,"選擇要放置的情報（任何顏色）",true,(-1))));
}
}
 inFuDi=false;
 async TryRescue(p){
if(!Engine.Woman(p)){return false;}
for(let h of $it(this.InOrder(p.Seat))){
if(h.Seat===p.Seat||!h.Is(Role.Tuxedo)||h.Revealed){continue;}
p.RoleKnown=true;
if(!(await this.Want(h,Skill.JiuMei,"翻開身份牌，拯救即將死亡的"+$s(p.Name)+"（"+$s(Names.Of$6(p.Role))+"）？",p.Seat))){continue;}
(await this.Unmask(h));
let burn=$L.ToList($L.Where(p.Intel,((c)=>c.Has(CardColor.Black))));
for(let c of $it(burn)){
$C.remove(p.Intel,c);
this.discard.push(c);
}
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Rescue;$o1.Seat=h.Seat;$o1.Target=p.Seat;$o1.Count=burn.length;$o1.Cards=burn;$o1.Skill=Skill.JiuMei;})));
return true;
}
return false;
}
 async OfferTakeIdentity(dead){
for(let h of $it(this.InOrder(dead.Seat))){
if(h.Seat===dead.Seat||!h.Is(Role.Perfume)||dead.Revealed){continue;}
if(!(await this.Want(h,Skill.LinWei,"移除自己的身份牌，取得"+$s(dead.Name)+"的身份牌？",dead.Seat))){continue;}
h.Identity=dead.Identity;
dead.Identity=Faction.None;
h.Revealed=false;
h.KnownTo.clear();
for(let r of $it(h.Probes)){r.Old=true;}
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.TakeId;$o1.Seat=h.Seat;$o1.Target=dead.Seat;$o1.Factions=[h.Identity];}),[h.Seat]));
return h;
}
return null;
}
 async OnDeath(p,hand,heir){
let others=this.Others(p.Seat);
if(p.Role===Role.LaoGui&&p.RoleUp&&hand.length>0&&others.length>0&&(await this.Agree(p,Skill.YiZhi,"將最多 2 張手牌作為一人的情報？",(-1)))){
let t=this.P[(await this.AskTarget(p.Seat,others,Skill.YiZhi,"遺志：選擇一位玩家，你的手牌將成為他的情報"))];
(await this.Show(p,Skill.YiZhi,t.Seat));
for(let c of $it((await this.PickCards(p,hand,1,Math.min(2,hand.length),Skill.YiZhi,"遺志：選擇最多 2 張手牌，作為"+$s(t.Name)+"的情報",true)))){
$C.remove(this.limbo,c);
$C.remove(hand,c);
if(t.Alive){(await this.Gain(t,c,p.Seat,p.Seat,false));}
else {this.discard.push(c);}
}
}
for(let q of $it($L.ToList($L.Where(this.InOrder(p.Seat),((x)=>x.Is(Role.Tuxedo)))))){
if(hand.length===0||!Engine.Man(p)||!(await this.WantLimit(q,Skill.QingDi,"收走"+$s(p.Name)+"的全部手牌（"+hand.length+" 張）？",p.Seat))){continue;}
let take=$L.ToList(hand);
hand.length=0;
for(let c of $it(take)){
$C.remove(this.limbo,c);
q.Hand.push(c);
}
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Shift;$o1.Seat=p.Seat;$o1.Target=q.Seat;$o1.From=Zone.Hand;$o1.To=Zone.Hand;$o1.Count=take.length;$o1.Cards=take;$o1.Skill=Skill.QingDi;}),[q.Seat]));
}
for(let q of $it($L.ToList($L.Where(this.InOrder(p.Seat),((x)=>x.Is(Role.LiuJie)))))){
if(hand.length===0){break;}
(await this.Show(q,Skill.SouQu,p.Seat));
let c=(await this.PickCards(q,hand,1,1,Skill.SouQu,"搜取："+$s(p.Name)+"的手牌，選擇 1 張",false,p.Seat))[0];
let k=(await this.Choose(q,Skill.SouQu,"搜取："+$s(Names.Of$1(c))+"色【"+$s(Names.Of$4(c.Func))+"】，要怎麼處理？",["加入手牌","作為自己的情報","不拿"],p.Seat,c));
if(k===2){continue;}
$C.remove(hand,c);
$C.remove(this.limbo,c);
if(k===1){
(await this.Gain(q,c,(-1),p.Seat,false));
continue;
}
q.Hand.push(c);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Shift;$o1.Seat=p.Seat;$o1.Target=q.Seat;$o1.From=Zone.Hand;$o1.To=Zone.Hand;$o1.Count=1;$o1.Cards=[c];$o1.Skill=Skill.SouQu;}),[q.Seat]));
}
for(let c of $it(hand)){
$C.remove(this.limbo,c);
this.discard.push(c);
}
if(p.Role===Role.FuPing&&p.RoleUp){
let h=$L.ToList($L.Where(this.Others(p.Seat),((x)=>this.P[x].Hand.length>0)));
if(h.length>0&&!p.LimitUsed&&(await this.Agree(p,Skill.BuShu,"先多檢視一人的手牌？",(-1)))){
let see=this.P[(await this.AskTarget(p.Seat,h,Skill.BuShu,"部屬：要檢視誰的手牌？"))];
p.LimitUsed=true;
(await this.Show(p,Skill.BuShu,see.Seat));
(await this.ViewHand(p,see,Skill.BuShu));
}
if(h.length>0&&(await this.Want(p,Skill.HouZhuo,"檢視一位玩家的手牌，並將其中 1 張放到一人面前？",(-1)))){
let o=this.P[(await this.AskTarget(p.Seat,h,Skill.HouZhuo,"後著：要檢視誰的手牌？"))];
(await this.PlaceAny(p,o.Hand,this.Others(p.Seat),Skill.HouZhuo,"後著：選擇"+$s(o.Name)+"的 1 張手牌作為情報",false,o.Seat));
}
}
for(let q of $it(this.InOrder(p.Seat))){
if(q.Is(Role.DaoFeng)&&(await this.Want(q,Skill.ShiXue,"抽 4 張牌，然後將 1 張手牌分給另一人？",(-1)))){
(await this.DrawCards(q,4));
(await this.GiveOne(q,Skill.ShiXue,"嗜血：選擇 1 張手牌分給另一位玩家"));
}
if(q.Is(Role.HuangQue)){(await this.Place(q,this.Others(q.Seat),2,Skill.ZaiHou,"黃雀在後：在一人面前放置最多 2 張黑色情報？"));}
}
}
 async WantLimit(p,s,text,target){
if(p.LimitUsed||!(await this.Want(p,s,text,target))){return false;}
p.LimitUsed=true;
return true;
}
 async Guard(p){
if(!p.Is(Role.Perfume)){return;}
(await this.Show(p,Skill.GongShou,(-1)));
(await this.DrawCards(p,2));
(await this.PutBack(p,1,Skill.GongShou));
}
 async OfferSword(p){
if(!p.Is(Role.DaoFeng)){return;}
let t=this.LockTargets(p);
if(t.length===0){return;}
let k=(await this.Choose(p,Skill.LiangJian,"亮劍：抽牌之前，要鎖定其他玩家嗎？人數不限",["不發動","挑選對象","鎖定所有人"],(-1),null));
if(k===0){return;}
$C.setAdd(this.turnUsed,Skill.LiangJian);
let pick=k===2?$L.ToList(t):[];
while(k===1){
let s=(await this.AskTarget(p.Seat,t,Skill.LiangJian,"亮劍：要鎖定誰？"));
pick.push(s);
$C.remove(t,s);
if(t.length===0||(await this.Choose(p,Skill.LiangJian,"亮劍：已選 "+pick.length+" 人，還要再鎖定別人嗎？",["就這樣","再選一人"],(-1),null))!==1){break;}
}
(await this.Show(p,Skill.LiangJian,pick.length===1?pick[0]:(-1)));
for(let s of $it(pick)){
$C.setAdd(this.locked,s);
$C.setAdd(this.skillLocked,s);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Locked;$o1.Seat=p.Seat;$o1.Target=s;$o1.Func=Func.Lock;$o1.Skill=Skill.LiangJian;})));
}
for(let q of $it($L.Where(this.InOrder(this.turn-1),((x)=>$C.has(pick,x.Seat))))){(await this.OfferFlipDraw(q));}
}
 async EndArmor(){
for(let p of $it($L.Where(this.P,((x)=>x.Armored)))){
p.Armored=false;
if(!p.Alive){continue;}
for(let c of $it($L.ToList($L.Where(p.Intel,((c)=>c.Has(CardColor.Black)&&this.fresh.has(c.Id)))))){(await this.BurnCard(p,p,c,Skill.HeJin));}
}
}
 async Trap(seat){
let taker=this.P[seat];
let to=this.transit.Victim;
if(to>=0&&to!==taker.Seat&&this.P[to].Is(Role.EMei)&&(await this.Want(this.P[to],Skill.JiZhong,"抽 1 張牌，並燒毀"+$s(taker.Name)+"面前的 1 張情報？",taker.Seat))){
(await this.DrawCards(this.P[to],1));
if(taker.Intel.length>0){(await this.BurnCard(this.P[to],taker,(await this.PickCards(this.P[to],taker.Intel,1,1,Skill.JiZhong,"計中計：選擇要燒毀的情報",false,taker.Seat))[0],Skill.JiZhong));}
}
}
 async Caught(seat){
let taker=this.P[seat];
let c=this.transit.Card;
let changed=this.transit.Changed;
(await this.Receive(seat));
if(changed){return;}
let other=$L.ToList($L.Where(this.discard,((x)=>Card.Tint(x)!==Card.Tint(c))));
if(!taker.Is(Role.EMei)||other.length===0||!(await this.WantLimit(taker,Skill.MouLiMou,"從棄牌堆拿 1 張不同顏色的牌作為自己的情報？",(-1)))){return;}
let got=(await this.PickCards(taker,other,1,1,Skill.MouLiMou,"謀裡謀：從棄牌堆選擇 1 張作為自己的情報",false,(-1)))[0];
$C.remove(this.discard,got);
(await this.Gain(taker,got,(-1),(-1),false));
}
 async AfterAny(p,from){
if(p.Is(Role.SteelK)&&(await this.Want(p,Skill.YanHu,"蓋伏此角色？（之後可以再用警覺）",(-1)))){(await this.Flip(p,false));}
if(p.Is(Role.DaiLi)&&(await this.Want(p,Skill.YunChou,"抽 1 張牌？",(-1)))){(await this.DrawCards(p,1));}
if(from<0||from===p.Seat||!this.P[from].Is(Role.Beret)||!p.Alive){return;}
let s=this.P[from];
let good=$L.ToList($L.Where(p.Intel,((c)=>c.Color!==CardColor.Black)));
if(good.length===0||!(await this.WantLimit(s,Skill.NiZhuan,"將"+$s(p.Name)+"面前的 1 張紅藍情報移到自己面前？",p.Seat))){return;}
let got=(await this.PickCards(s,good,1,1,Skill.NiZhuan,"逆轉：選擇要移到自己面前的情報",false,p.Seat))[0];
$C.remove(p.Intel,got);
(await this.Gain(s,got,(-1),p.Seat,false));
}
 async Valor(p){
(await this.Show(p,Skill.BenSe,(-1)));
(await this.DrawCards(p,2));
(await this.Place(p,this.Others(p.Seat),1,Skill.BenSe,"英雄本色：放置 1 張黑色情報？"));
}
 async ToHand(from,to,c,s){
$C.remove(from.Intel,c);
to.Hand.push(c);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Shift;$o1.Seat=from.Seat;$o1.Target=to.Seat;$o1.From=Zone.Intel;$o1.To=Zone.Hand;$o1.Count=1;$o1.Cards=[c];$o1.Skill=s;})));
}
 async DropHand(p,s){
let all=$L.ToList(p.Hand);
p.Hand.length=0;
$C.addRange(this.discard,all);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Shift;$o1.Seat=p.Seat;$o1.From=Zone.Hand;$o1.To=Zone.Discard;$o1.Count=all.length;$o1.Cards=all;$o1.Skill=s;})));
}
 async ViewHand(p,t,s){
let q=$init(new Ask(),$o1=>{$o1.Id=++this.askId;$o1.Seat=p.Seat;$o1.Kind=AskKind.Pick;$o1.Min=0;$o1.Max=0;$o1.Cards=$L.ToList(t.Hand);$o1.Skill=s;$o1.About=t.Seat;$o1.Text=$s(Names.Of$5(s))+"："+$s(t.Name)+"的手牌";$o1.Options=this.Number($L.ToList($L.Select(t.Hand,((c)=>$init(new Option(),$o2=>{$o2.Kind=OptKind.Pick;$o2.CardId=c.Id;$o2.Func=c.Func;$o2.Skill=s;$o2.Owner=t.Seat;})))));});
(await this.io.Ask([q]));
}
 async CheckAmmo(){
for(let p of $it(this.P)){
if(p.Role!==Role.Viper||!p.Alive){continue;}
if(p.Hand.length>0){
this.ammoAsked=false;
continue;
}
if(p.RoleUp||this.ammoAsked){continue;}
this.ammoAsked=true;
if((await this.Want(p,Skill.WuXian,"翻開角色並抽 2 張牌？",(-1)))){
(await this.Flip(p,true));
(await this.DrawCards(p,2));
}
}
}
 ammoAsked=false;
 InOrder(from){
return $L.ToList($L.Select($L.Range(1,this.P.length),((i)=>this.P[(from+i)%this.P.length])));
}
 async Show(p,s,target){
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Skill;$o1.Seat=p.Seat;$o1.Target=target;$o1.Skill=s;$o1.Role=p.Role;})));
}
 async Flip(p,up){
p.RoleUp=p.Flipped=up;
if(up){p.RoleKnown=true;}
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Flip;$o1.Seat=p.Seat;$o1.Flag=up;$o1.Role=p.Role;})));
}
 async Unmask(p){
p.Revealed=p.Unmasked=true;
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Unmask;$o1.Seat=p.Seat;$o1.Factions=[p.Identity];})));
}
 async BurnCard(by,o,c,s){
$C.remove(o.Intel,c);
this.discard.push(c);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Burned;$o1.Seat=by.Seat;$o1.Target=o.Seat;$o1.Card=c;$o1.Func=Func.Burn;$o1.Skill=s;})));
}
 async Want(p,s,text,target){
if(!(await this.Agree(p,s,text,target))){return false;}
(await this.Show(p,s,target));
return true;
}
 async Agree(p,s,text,target){
return (await this.AskOne(p.Seat,AskKind.Skill,this.YesNo(),1,$s(Names.Of$5(s))+"："+$s(text),s,target)).OptionId===0;
}
 async AskTarget(seat,t,s,text){
if(t.length===1){return t[0];}
let a=(await this.AskOne(seat,AskKind.Target,this.Number([$init(new Option(),$o1=>{$o1.Kind=OptKind.Pick;$o1.Func=Func.None;$o1.Skill=s;$o1.Targets=t;})]),0,text,s));
return $C.has(t,a.Target)?a.Target:t[0];
}
 async PickCards(p,from,min,max,s,text,own,owner=-1){
if(from.length<=min){return $L.ToList(from);}
let opts=this.Number($L.ToList($L.Select(from,((c)=>$init(new Option(),$o1=>{$o1.Kind=OptKind.Pick;$o1.CardId=c.Id;$o1.Func=c.Func;$o1.Skill=s;$o1.Owner=own?p.Seat:$L.First($L.DefaultIfEmpty($L.Select($L.Where(this.P,((x)=>$C.has(x.Intel,c))),((x)=>x.Seat)),owner));})))));
let q=$init(new Ask(),$o1=>{$o1.Id=++this.askId;$o1.Seat=p.Seat;$o1.Kind=AskKind.Pick;$o1.Options=opts;$o1.Min=min;$o1.Max=max;$o1.Cards=$L.ToList(from);$o1.Skill=s;$o1.Text=text;$o1.About=owner;});
let a;
$C.tryGet((await this.io.Ask([q])),p.Seat,{get v(){return a;},set v($){a=$;}},null);
return a==null||a.Picks==null?$L.ToList($L.Take(q.Cards,min)):$L.ToList($L.Select(a.Picks,((i)=>q.Cards[i])));
}
 async PickBlack(by,t,s,text){
let l=$L.ToList($L.Where(t.Intel,((c)=>c.Has(CardColor.Black))));
if(l.length===0){return null;}
return $L.All(l,((c)=>Card.Tint(c)===Card.Tint(l[0])))?l[l.length-1]:(await this.PickCards(by,l,1,1,s,text,false,t.Seat))[0];
}
 async Choose(p,s,text,list,about,shown){
let q=$init(new Ask(),$o1=>{$o1.Id=++this.askId;$o1.Seat=p.Seat;$o1.Kind=AskKind.Choice;$o1.Text=text;$o1.Skill=s;$o1.About=about;$o1.Cards=shown==null?null:[shown];$o1.Options=this.Number($L.ToList($L.Select(list,((x)=>$init(new Option(),$o2=>{$o2.Kind=OptKind.Pick;$o2.Func=Func.None;$o2.Text=x;$o2.Owner=about;})))));});
let a;
$C.tryGet((await this.io.Ask([q])),p.Seat,{get v(){return a;},set v($){a=$;}},null);
return a==null||a.OptionId<0?0:a.OptionId;
}
 async PutBack(p,n,s,from=null){
let part=from!=null;
from=$L.ToList((part?$L.Where(from,$m(p.Hand,"Contains")):p.Hand));
if(from.length===0){return;}
n=Math.min(n,from.length);
let back=(await this.PickCards(p,from,n,n,s,"選擇 "+n+$s((part?" 張剛抽到的牌放回牌庫頂":" 張手牌放回牌庫頂"))+$s((n>1?"（後選的在最上面）":"")),true));
for(let c of $it(back)){
$C.remove(p.Hand,c);
this.deck.push(c);
}
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Shift;$o1.Seat=p.Seat;$o1.From=Zone.Hand;$o1.To=Zone.Deck;$o1.Count=back.length;$o1.Cards=back;$o1.Skill=s;}),[p.Seat]));
}
 async Throw(p,from,s,text){
let d=(await this.PickCards(p,from,1,1,s,text,true))[0];
$C.remove(p.Hand,d);
this.discard.push(d);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Shift;$o1.Seat=p.Seat;$o1.From=Zone.Hand;$o1.To=Zone.Discard;$o1.Count=1;$o1.Cards=[d];$o1.Skill=s;})));
}
 async GiveOne(p,s,text){
let t=this.Others(p.Seat);
if(p.Hand.length===0||t.length===0){return;}
let c=(await this.PickCards(p,p.Hand,1,1,s,text,true))[0];
let to=this.P[(await this.AskTarget(p.Seat,t,s,"要把這張牌分給誰？"))];
$C.remove(p.Hand,c);
to.Hand.push(c);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Shift;$o1.Seat=p.Seat;$o1.Target=to.Seat;$o1.From=Zone.Hand;$o1.To=Zone.Hand;$o1.Count=1;$o1.Cards=[c];$o1.Skill=s;}),[p.Seat,to.Seat]));
}
 async Steal(p,t,s){
let c=t.Hand[this.rng.Next(t.Hand.length)];
$C.remove(t.Hand,c);
p.Hand.push(c);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Shift;$o1.Seat=t.Seat;$o1.Target=p.Seat;$o1.From=Zone.Hand;$o1.To=Zone.Hand;$o1.Count=1;$o1.Cards=[c];$o1.Skill=s;}),[p.Seat,t.Seat]));
}
 async StealAny(p,s,look){
let t=$L.ToList($L.Where(this.Others(p.Seat),((x)=>this.P[x].Hand.length>0)));
if(t.length===0||!(await this.Want(p,s,look?"檢視一人的手牌，然後隨機抽取 1 張？":"抽取任意一人的 1 張手牌？",(-1)))){return;}
let from=this.P[(await this.AskTarget(p.Seat,t,s,"要抽取誰的手牌？"))];
if(look){(await this.ViewHand(p,from,s));}
(await this.Steal(p,from,s));
}
 async Place(p,targets,max,s,text){
let black=$L.ToList($L.Where(p.Hand,((c)=>c.Has(CardColor.Black))));
targets=$L.ToList($L.Where(targets,((x)=>this.P[x].Alive)));
if(black.length===0||targets.length===0){return;}
if(text!=null&&(await this.AskOne(p.Seat,AskKind.Skill,this.YesNo(),1,text,s,targets.length===1?targets[0]:(-1))).OptionId!==0){return;}
if(s===Skill.XiaoLi||s===Skill.ZaiHou){(await this.Show(p,s,targets.length===1?targets[0]:(-1)));}
let t=this.P[(await this.AskTarget(p.Seat,targets,s,"要把黑色情報放在誰面前？"))];
if(s===Skill.ZaiHou){
(await this.Lay(p,t,(await this.PickCards(p,black,1,Math.min(max,black.length),s,"選擇要放置的黑色手牌（最多 "+Math.min(max,black.length)+" 張，同時放置）",true))));
return;
}
for(let c of $it((await this.PickCards(p,black,1,Math.min(max,black.length),s,"選擇要放置的黑色手牌"+$s((max>1?"（最多 "+max+" 張）":"")),true)))){
if(!t.Alive||!p.Alive){return;}
$C.remove(p.Hand,c);
(await this.Gain(t,c,p.Seat,p.Seat,false));
}
}
 async PlaceAny(p,from,t,s,text,own,owner){
let c=(await this.PickCards(p,from,1,1,s,text,own,owner))[0];
let to=this.P[(await this.AskTarget(p.Seat,t,s,"把這張"+$s(Names.Intel$1(c))+"放在誰面前？"))];
$C.remove(from,c);
(await this.Gain(to,c,p.Seat,owner>=0?owner:p.Seat,false));
return to.Seat;
}
 async PlaceTogether(p,t,max,s){
let black=$L.ToList($L.Where(p.Hand,((c)=>c.Has(CardColor.Black))));
if(black.length===0){return;}
max=Math.min(max,black.length);
if((await this.AskOne(p.Seat,AskKind.Skill,this.YesNo(),1,$s(Names.Of$5(s))+"：在"+$s(t.Name)+"面前放置黑色情報？（最多 "+max+" 張）",s,t.Seat)).OptionId!==0){return;}
(await this.Lay(p,t,(await this.PickCards(p,black,1,max,s,"選擇要放置的黑色手牌（最多 "+max+" 張）",true))));
}
 async Lay(p,t,cards){
for(let c of $it(cards)){
$C.remove(p.Hand,c);
t.Intel.push(c);
$C.setAdd(this.fresh,c.Id);
}
for(let c of $it(cards)){(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Receive;$o1.Seat=t.Seat;$o1.Target=p.Seat;$o1.Card=c;})));}
(await this.CheckDeath(t,p.Seat));
for(let c of $it(cards)){(await this.AfterAny(t,(-1)));}
if($L.Any(cards,((c)=>c.Mixed))){(await this.AfterGood(t,(-1)));}
(await this.AfterFake(t,(-1)));
}
 async MoveIntel(t,cards,toDeck,s){
for(let c of $it(cards)){
$C.remove(t.Intel,c);
if(toDeck){this.deck.push(c);}
else {this.discard.push(c);}
}
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Shift;$o1.Seat=t.Seat;$o1.From=Zone.Intel;$o1.To=toDeck?Zone.Deck:Zone.Discard;$o1.Count=cards.length;$o1.Cards=cards;$o1.Skill=s;})));
}
 constructor(players,cards,io,rng,setup,useRoles){this.P=players;
this.deck=cards;
this.io=io;
this.rng=rng;
this.total=cards.length;
for(let c of $it(cards)){this.mix[c.Trans*5+Card.Tint(c)]++;}
this.setup=setup;
this.useRoles=useRoles||!setup.Simple;}
}
const Engine_Stage=$enum({Main:0,Declare:1,Arrive:2,End:3});
class Engine_Item{
 Id=0;
 Seat=0;
 Target=0;
 Card=null;
 As=0;
 Skill=0;
 Cancelled=false;
 Firm=false;
 Known=null;
 ExposableBy(skill){
return !this.Cancelled&&!this.Firm&&this.As!==Func.None&&(skill||this.Skill===Skill.None||this.Skill===Skill.YuMou||this.Skill===Skill.HuanRi);
}
}
class Engine_Transit{
 Card=null;
 Sender=0;
 At=0;
 Target=0;
 Dir=1;
 Taker=(-1);
 Push=(-1);
 Must=(-1);
 Victim=(-1);
 Refused=false;
 Changed=false;
 Reversed=false;
 FaceUp=false;
 Back=false;
 Swapped=false;
 Mode=0;
 Known=new Set([]);
}
class GameVersion{
 static Number="4.8";
 static Date="2027-01-02";
 static get Text(){
return "v"+$s("4.8");
}
}
const SeatKind=$enum({Open:0,Human:1,Ai:2});
const AiLevel=$enum({Easy:0,Normal:1,Hard:2,Mad:3});
const Ev=$enum({GameStart:0,TurnStart:1,Draw:2,Reshuffle:3,PlayCard:4,Negated:5,Fizzle:6,Locked:7,Lured:8,Intercepted:9,Returned:10,Decoded:11,Burned:12,ProbeResult:13,ChaosStart:14,Declare:15,Move:16,Refuse:17,Receive:18,Death:19,OutOfIntel:20,GameOver:21,TurnEnd:22,Prepare:23,RoleSet:24,Mulligan:25,Skill:26,Shift:27,Flip:28,Unmask:29,Peek:30,Rescue:31,Reveal:32,Swap:33,Unveil:34,TakeId:35,Reroll:36,Replaced:37,Transferred:38,DocRead:39,Join:40,Guarded:41});
const AskKind=$enum({Main:0,Respond:1,Receive:2,Discard:3,Role:4,Mulligan:5,Skill:6,Target:7,Pick:8,Choice:9});
const OptKind=$enum({Play:0,Send:1,EndTurn:2,Yes:3,No:4,Pick:5,Skill:6});
const Zone=$enum({Hand:0,Intel:1,Deck:2,Discard:3});
const WinWay=$enum({None:0,Faction:1,MateFaction:2,Mission:3,Shared:4,Escort:5,Last:6,MateLast:7,Wipe:8,MateWipe:9});
const ProbeResult=$enum({Claim:0,Draw:1,Discard:2});
class ProbeRecord{
 No=0;
 Round=0;
 By=0;
 Result=0;
 Text=null;
 Card=null;
 Lost=null;
 Drew=0;
 Guess=0;
 Unsure=false;
 Doc=false;
 Old=false;
 Seen=null;
}
ProbeRecord.$props={Card:"CCard",Lost:"CCard"};
class GameEvent{
 Type=0;
 Seat=0;
 Target=0;
 StackId=0;
 Count=0;
 Func=0;
 Trans=0;
 Card=null;
 Cards=null;
 Text=null;
 Flag=false;
 Winners=null;
 Factions=null;
 Ways=null;
 Skill=0;
 From=0;
 To=0;
 Role=0;
 Clone(){
return $T.clone(this);
}
 constructor(){this.Role=Role.None;
this.Seat=(-1);
this.Target=(-1);
this.StackId=(-1);}
}
GameEvent.$props={Card:"CCard",Cards:"LCCard"};
class Option{
 Id=0;
 Kind=0;
 CardId=0;
 Func=0;
 Skill=0;
 Role=0;
 Text=null;
 Owner=0;
 Targets=null;
}
class Ask{
 Id=0;
 Seat=0;
 Kind=0;
 Timeout=0;
 Auto=false;
 AtMe=false;
 Text=null;
 Skill=0;
 About=0;
 Min=0;
 Max=0;
 Cards=null;
 Options=null;
}
Ask.$props={Cards:"LCCard",Options:"LCOption"};
class Answer{
 AskId=0;
 OptionId=0;
 Target=0;
 Picks=null;
}
class SeatView{
 Name=null;
 Kind=0;
 Level=0;
 HandCount=0;
 Intel=null;
 Alive=false;
 Killed=false;
 Locked=false;
 Lured=false;
 Armored=false;
 Joined=false;
 Connected=false;
 Auto=false;
 Identity=0;
 Secret=false;
 Role=0;
 RoleUp=false;
 RoleKnown=false;
 Spent=null;
 Probes=null;
}
SeatView.$props={Intel:"LCCard",Probes:"LCProbeRecord"};
class TransitView{
 Sender=0;
 At=0;
 Target=0;
 Dir=0;
 FaceUp=false;
 Passing=false;
 Bound=0;
 Back=false;
 Trans=0;
 Card=null;
}
TransitView.$props={Card:"CCard"};
class StackView{
 Id=0;
 No=0;
 Seat=0;
 Target=0;
 Func=0;
 Skill=0;
 Card=null;
}
StackView.$props={Card:"CCard"};
class PlayerView{
 Me=0;
 Identity=0;
 Hand=null;
 Seats=null;
 Stack=null;
 Transit=null;
 DeckCount=0;
 DiscardCount=0;
 Turn=0;
 Sent=false;
 Over=false;
 Started=false;
 UseRoles=false;
 Mix=null;
 Setup=null;
}
PlayerView.$props={Hand:"LCCard",Seats:"LCSeatView",Stack:"LCStackView",Transit:"CTransitView"};
class LobbySeat{
 Kind=0;
 Name=null;
 Level=0;
 Host=false;
}
class Msg{
 Kind=null;
 Name=null;
 Token=null;
 Version=null;
 Text=null;
 Seat=0;
 Seq=0;
 Value=0;
 Value2=0;
 Mixed=false;
 Supply=false;
 NoSwap=false;
 PickFaction=false;
 Time=0;
 Reply=0;
 PickRole=false;
 WantFaction=0;
 WantRole=0;
 Lobby=null;
 Event=null;
 View=null;
 Ask=null;
 Answer=null;
}
Msg.$props={Lobby:"LCLobbySeat",Event:"CGameEvent",View:"CPlayerView",Ask:"CAsk",Answer:"CAnswer"};
class Wire{
 static Version="4.8";
 static ToLine(m){
{let ms=new MemoryStream();{
Wire.S.WriteObject(ms,m);
return Encoding.UTF8.GetString(ms.ToArray());
}}
}
 static FromLine(line){
{let ms=new MemoryStream(Encoding.UTF8.GetBytes(line));return Wire.S.ReadObject(ms);}
}
}
$lazy(Wire,{
 S:()=>new DataContractJsonSerializer(Msg)});
class LocalLink{
 other=null;
 closed=0;
 Received=null;
 Closed=null;
 static Pair(a,b){
a.v=new LocalLink();
b.v=new LocalLink();
a.v.other=b.v;
b.v.other=a.v;
}
 Send(m){
if(this.closed===0){
let h=this.other.Received;
if(h!=null){h(this.other,m);}
}
}
 Close(){
if(Interlocked.Exchange({get v(){return this.closed;},set v($){this.closed=$;}},1)===1){return;}
let h=this.other.Closed;
if(h!=null){h(this.other);}
}
}
class RemoteLink{
 host=null;
 name=null;
 token=null;
 port=0;
 link=null;
 stop=false;
 playing=false;
 Received=null;
 Closed=null;
 async Connect(){
let c=new TcpClient();
try{
let r=c.BeginConnect(this.host,this.port,null,null);
if(!(await r.AsyncWaitHandle.WaitOne(5000))){throw new IOException("連線逾時");}
c.EndConnect(r);
}catch($e){{c.Close();
throw $e;}}
let l=new TcpLink(c);
this.link=l;
$ev(l,"Received",$m(this,"OnMsg"));
$ev(l,"Closed",$m(this,"OnClosed"));
l.Start();
l.Send($init(new Msg(),$o1=>{$o1.Kind="hello";$o1.Name=this.name;$o1.Token=this.token;$o1.Version="4.8";}));
if(this.stop){l.Close();}
}
 OnMsg(l,m){
if(l!==this.link){return;}
if(m.Kind==="event"||m.Kind==="resync"){this.playing=true;}
if(m.Kind==="lobby"){this.playing=false;}
if(m.Kind==="reject"||m.Kind==="closed"){this.stop=true;}
this.Raise(m);
}
 OnClosed(l){
if(l!==this.link){return;}
if(this.stop||!this.playing){
this.stop=true;
let h=this.Closed;
if(h!=null){h(this);}
return;
}
this.Raise($init(new Msg(),$o1=>{$o1.Kind="offline";}));
$init(new Thread((async ()=>{
while(!this.stop){
try{
(await this.Connect());
return;
}catch($e){{(await Thread.Sleep(2000));}}
}
})),$o1=>{$o1.IsBackground=true;$o1.Name="net-retry";}).Start();
}
 Raise(m){
let h=this.Received;
if(h!=null){h(this,m);}
}
 Send(m){
let l=this.link;
if(l!=null){l.Send(m);}
}
 Close(){
this.stop=true;
let l=this.link;
if(l!=null){l.Close();}
}
 Drop(){
this.link.Close();
}
 constructor(host,port,name,token){this.host=host;
this.port=port;
this.name=name;
this.token=token;}
}
const Role=$enum({None:-1,LaoGui:0,Coder:1,LaoQiang:2,HuangQue:3,ShanLing:4,Beauty:5,XiaoBai:6,Chief:7,Killer:8,Tuxedo:9,QiBai:10,DaoFeng:11,LiuJie:12,XiaoMaGe:13,JiuJiu:14,Beret:15,Viper:16,BlackRose:17,EMei:18,LaoJin:19,FuPing:20,DaiLi:21,Holmes:22,Perfume:23,SteelK:24});
const Gender=$enum({Male:0,Female:1,Both:2});
const Skill=$enum({None:0,JiuJi:1,ChengFu:2,YiZhi:3,XianJi:4,HouZhuo:5,HeMou:6,JuJi:7,XueRan:8,JieShang:9,JiZhong:10,QiZu:11,FuDi:12,SuYi:13,DongXi:14,FuJi:15,ZaiHou:16,JingJue:17,YanHu:18,GeQiang:19,TouLong:20,LianJi:21,YuMou:22,YingXiong:23,JiuMei:24,MinRui:25,LianDong:26,FengDu:27,LiangJian:28,ShiXue:29,JingMing:30,AiQing:31,KaoWen:32,SouQu:33,BenSe:34,YinMou:35,YangMou:36,HuanRi:37,TouTian:38,ShouMai:39,ShengDong:40,WuXian:41,XiaoLi:42,YunChou:43,JieLu:44,ZhenXiang:45,GongShou:46,LinWei:47,XiSheng:48,TanPai:49,DianShe:50,MouLiMou:51,TianYi:52,TangLang:53,FanJi:54,JiaMi:55,HeiWen:56,BuShu:57,ShaYi:58,DuoDuo:59,NiZhuan:60,QingDi:61,ShaShen:62,BianZhuang:63,YanXing:64,GuiJi:65,ChuMai:66,LengXue:67,JiZhi:68,ZaoBi:69,XiJie:70,HeJin:71,ChouHen:72});
class RoleInfo{
 Id=0;
 Name=null;
 Sex=0;
 Hidden=false;
 Skills=null;
 Mission=null;
 get Male(){
return this.Sex!==Gender.Female;
}
 get Female(){
return this.Sex!==Gender.Male;
}
}
class Roles{
 static R(id,n,g,h,s,m){
return $init(new RoleInfo(),$o1=>{$o1.Id=id;$o1.Name=n;$o1.Sex=g;$o1.Hidden=h;$o1.Skills=s;$o1.Mission=m;});
}
 static Get(r){
return Roles.All[r];
}
 static Limit(r){
return r===Role.None?Skill.None:Roles.limits[r];
}
 static IsLimit(s){
return s>=Skill.XiSheng;
}
}
$lazy(Roles,{
 All:()=>[Roles.R(Role.LaoGui,"老鬼",Gender.Female,true,"就計：被試探或鎖定時，可翻開此角色，然後抽 2 張牌。\n城府：被試探時可隱瞞身份，任選牌上的一項行動。\n遺志：死亡時，可將最多 2 張手牌作為一人的情報。\n犧牲（限定）：放 1 張黑色手牌到自己面前並抽 1 張牌，抽完才判定死亡。","死亡時，手牌有 3 張以上紅色"),Roles.R(Role.Coder,"譯電員",Gender.Female,true,"速譯：情報傳遞時，可翻開此角色，檢視傳遞中的情報並抽 1 張牌。\n洞悉：有人成功使用破譯或識破時，可蓋伏此角色。\n加密（限定）：你傳出情報時，這回合你的情報不受截獲、調包、轉移、破譯影響；已經打出的也會失效（擋不住截上截）。","獲得 3 張以上藍色情報"),Roles.R(Role.LaoQiang,"老槍",Gender.Male,true,"就計：被試探或鎖定時，可翻開此角色，然後抽 2 張牌。\n合謀：蓋伏此角色，與一人互看身份牌。若他是翻開的潛伏角色，可再放 1 張黑色手牌到自己面前，把他也蓋伏。\n攤牌（限定）：與一人同時翻開身份牌。","獲得 3 張以上紅色情報"),Roles.R(Role.HuangQue,"黃雀",Gender.Female,true,"潛藏伏擊：翻開此角色，將另一人的 1 張情報放回牌庫頂。\n黃雀在後：其他玩家死亡時，可在一人面前同時放置最多 2 張黑色情報。\n螳螂捕蟬（限定）：他人回合傳遞情報時，指定一人視為被鎖定。","潛伏與軍情各至少一人死亡"),Roles.R(Role.ShanLing,"閃靈",Gender.Female,true,"狙擊：翻開此角色，將另一人最多 3 張情報置入棄牌堆。\n點射（限定）：燒毀場上任意 1 張情報。","親手讓一位沒有紅藍情報的玩家死亡"),Roles.R(Role.Beauty,"大美女",Gender.Female,false,"精明：抽牌階段改為抽 3 張牌。\n愛情：自己回合，翻開身份牌，燒毀場上最多 3 張黑色情報。\n仇恨（限定）：棄掉全部手牌，將自己的 1 張黑色情報移到一名男性面前（自己回合要先傳出情報）。","男性角色達成勝利條件時，你的黑色情報不超過 1 張"),Roles.R(Role.XiaoBai,"小白",Gender.Both,false,"喬裝：同時視為男性與女性。\n收買：交給一人 4 張手牌，獲得他面前的 1 張情報。\n出賣（限定）：棄掉自己面前 2 張紅藍情報，獲得另一人面前的 1 張情報。","你第一個死亡，或潛伏與軍情其中一方全滅"),Roles.R(Role.Chief,"情報處長",Gender.Male,false,"隔牆有耳：成功使用試探時，抽 2 張牌，然後將 1 張手牌放回牌庫頂。\n偷龍轉鳳：情報傳到你面前時，可將該情報與牌庫頂第一張牌調換（每次傳遞一次）。\n鑿壁偷光（限定）：發動偷龍轉鳳時，先看牌庫頂最多 5 張，挑 1 張來調換，原本的情報放到牌庫頂。","獲得 3 張以上紅色情報"),Roles.R(Role.Killer,"職業殺手",Gender.Male,false,"連擊：有人獲得你傳出的黑色情報時，抽 2 張牌，然後可在他面前再放置 1 張黑色情報。\n預謀：你的密電牌可以當作鎖定使用。\n冷血（限定）：出牌階段，這回合你的所有手牌都能當作鎖定，而且不能被無效。","親手讓另一人成為第二位或以後死亡的玩家"),Roles.R(Role.Tuxedo,"禮服蒙面人",Gender.Male,false,"英雄：獲得黑色情報時，可抽 3 張牌，然後將其中 1 張放回牌庫頂。\n救美：一位女性死亡時，可翻開身份牌，燒毀她面前所有黑色情報來拯救她。\n情敵（限定）：一名男性死亡時，收走他的全部手牌。","一位女性達成勝利條件"),Roles.R(Role.QiBai,"柒佰",Gender.Male,false,"敏銳：可在他人回合使用鎖定。\n聯動：成功使用鎖定時，抽 3 張牌，然後將 1 張手牌分給另一人。\n風度：你達成勝利條件時，選擇一位女性一同勝利。\n變裝（限定）：將 1 張直達牌當作鎖定使用，不能被無效。","獲得 5 張以上紅藍情報"),Roles.R(Role.DaoFeng,"刀鋒",Gender.Male,false,"亮劍：回合開始、抽牌之前，可指定任意人數被鎖定。\n嗜血：其他玩家死亡時，可抽 4 張牌，然後將 1 張手牌分給另一人。\n殺意（限定）：自己回合，將 1 張黑色手牌當作直達傳出。","潛伏與軍情各至少一人死亡"),Roles.R(Role.LiuJie,"六姐",Gender.Female,false,"拷問：成功試探一人時，可先抽取他的 1 張手牌，再結算試探。\n搜取：有玩家死亡時，檢視他的手牌，可拿 1 張加入手牌或作為自己的情報。\n嚴刑（限定）：你的試探讓人抽牌或棄牌時，棄掉他的全部手牌。","獲得 6 張以上情報"),Roles.R(Role.XiaoMaGe,"小馬哥",Gender.Male,false,"英雄本色：獲得黑色情報時，抽 2 張牌，然後可在一人面前放置 1 張黑色情報。\n殺身成仁（限定）：獲得第 3 張黑色情報時，先發動英雄本色，判定勝利之後才判定死亡。","潛伏與軍情各至少一人死亡"),Roles.R(Role.JiuJiu,"怪盜九九",Gender.Male,false,"陰謀：有人獲得你傳出的黑色情報時，可抽取任意一人的 1 張手牌。\n陽謀：你獲得傳出的黑色情報時，可檢視一人的手牌，然後隨機抽取 1 張。\n詭計（限定）：將自己面前的 1 張紅藍情報收回手牌。","手牌達到 10 張以上"),Roles.R(Role.Beret,"貝雷帽",Gender.Male,false,"換日：你的黑色手牌可以當作鎖定使用。\n偷天：有人獲得你傳出的黑色情報時，可將他面前的 1 張情報收進手牌。\n逆轉（限定）：有人獲得你傳出的情報時，將他面前的 1 張紅藍情報移到自己面前。","手牌集齊 3 張紅色與 3 張藍色"),Roles.R(Role.Viper,"蝮蛇",Gender.Male,false,"聲東擊西：情報傳遞時，可蓋伏此角色，視為使用調虎離山。\n彈藥無限：沒有手牌時，可翻開此角色並抽 2 張牌。\n合金裝備（限定）：這回合你不會因為黑色情報死亡；回合結束時，燒毀你這回合獲得的黑色情報。","有人達成勝利條件時沒有玩家死亡（你奪走勝利，獨自獲勝）"),Roles.R(Role.BlackRose,"黑玫瑰",Gender.Female,true,"血染玫瑰：翻開此角色並指定一人，展示牌庫頂兩張牌。其中有黑色時，可在他面前放置最多 3 張黑色情報；否則最多 1 張。\n黑色之吻（限定）：自己回合，將 1 張黑色手牌當作直達傳出，對方視為被鎖定。","親手讓一位有 3 張以上紅藍情報的玩家死亡"),Roles.R(Role.EMei,"峨眉峰",Gender.Male,true,"截上截：他人回合傳遞情報時，可翻開此角色，視為使用截獲。\n計中計：傳到你面前的情報被別人截獲或調包時，可抽 1 張牌，並燒毀他面前的 1 張情報。\n謀裡謀（限定）：你截獲情報後，從棄牌堆拿 1 張不同顏色的牌作為自己的情報。","獲得 3 張以上藍色情報"),Roles.R(Role.LaoJin,"老金",Gender.Male,true,"棄卒保帥：你的牌被識破時，可翻開此角色，抽 6 張牌，再將 2 張手牌依任意順序放回牌庫頂，之後才檢查任務。\n釜底抽薪：獲得黑色情報時，可再放 1 張黑色情報到自己面前並蓋伏此角色，然後在任意位玩家面前各放置 1 張情報。\n天衣無縫（限定）：這回合你使用的牌立即生效，其他人不能回應。","手牌集齊 3 張紅色與 3 張藍色"),Roles.R(Role.FuPing,"浮萍",Gender.Female,true,"先機：翻開此角色，抽取另一人最多 3 張手牌，然後他抽 1 張牌。\n後著：死亡時，可檢視另一人的手牌，將其中 1 張放到一人面前。\n部屬（限定）：發動後著時，先多檢視一人的手牌。","成為第二位或以後死亡的玩家"),Roles.R(Role.DaiLi,"戴笠",Gender.Male,false,"笑裡藏刀：其他玩家獲得你傳出的紅藍情報時，可在他面前放置 1 張黑色情報。\n運籌帷幄：獲得情報時，可抽 1 張牌。\n咄咄逼人（限定）：你的試探讓人抽牌或棄牌時，在他面前放置最多 2 張黑色情報。","獲得 3 張以上藍色情報"),Roles.R(Role.Holmes,"福爾摩斯",Gender.Male,false,"揭露：情報傳遞時，可棄 1 張手牌，翻開傳遞中的密電；若為黑色，抽 2 張牌。\n真相：有人成功使用試探時，先檢視該試探。\n細節（限定）：獲得黑色情報時，可從手牌再放 1 張情報到自己面前。","獲得 3 張以上紅色情報"),Roles.R(Role.Perfume,"致命香水",Gender.Female,false,"攻守兼備：成功使用鎖定或調虎離山時，抽 2 張牌，然後將 1 張手牌放回牌庫頂。\n臨危受命：其他玩家死亡、翻開身份牌前，可將你的身份牌移出遊戲，取得他的身份牌。\n急中生智（限定）：將自己面前的 1 張情報當作任意功能牌使用（試探除外）。","無（只能靠臨危受命換身份獲勝）"),Roles.R(Role.SteelK,"鋼鐵特工K",Gender.Male,true,"警覺：有人使用卡牌時，可翻開此角色，視為使用識破。\n掩護：獲得情報時，可蓋伏此角色。\n反擊（限定）：有人使用識破時，使它無效，並將那張牌收進手牌。","手牌集齊 4 張識破")],
 limits:()=>[Skill.XiSheng,Skill.JiaMi,Skill.TanPai,Skill.TangLang,Skill.DianShe,Skill.ChouHen,Skill.ChuMai,Skill.ZaoBi,Skill.LengXue,Skill.QingDi,Skill.BianZhuang,Skill.ShaYi,Skill.YanXing,Skill.ShaShen,Skill.GuiJi,Skill.NiZhuan,Skill.HeJin,Skill.HeiWen,Skill.MouLiMou,Skill.TianYi,Skill.BuShu,Skill.DuoDuo,Skill.XiJie,Skill.JiZhi,Skill.FanJi],
 TurnSkills:()=>[Skill.LiangJian,Skill.TouLong],
 Active:()=>[Skill.SuYi,Skill.HeMou,Skill.JuJi,Skill.JieShang,Skill.FuJi,Skill.JingJue,Skill.YanHu,Skill.XueRan,Skill.XianJi,Skill.ShouMai,Skill.JieLu,Skill.ShengDong,Skill.WuXian,Skill.AiQing]});
class Variant{
 Name=null;
 Lurker=0;
 Bureau=0;
 Bystander=0;
 get Players(){
return this.Lurker+this.Bureau+this.Bystander;
}
 get Simple(){
return this.Bystander===0;
}
 static V(n,a,b,c){
return $init(new Variant(),$o1=>{$o1.Name=n;$o1.Lurker=a;$o1.Bureau=b;$o1.Bystander=c;});
}
 static Default=2;
 Describe(){
return "潛伏 "+this.Lurker+"　軍情 "+this.Bureau+$s((this.Bystander>0?"　醬油 "+this.Bystander:""));
}
}
$lazy(Variant,{
 All:()=>[Variant.V("4 人",1,1,2),Variant.V("4 人簡易",2,2,0),Variant.V("5 人",2,2,1),Variant.V("6 人",2,2,2),Variant.V("6 人簡易",3,3,0),Variant.V("7 人標準",3,3,1),Variant.V("7 人",2,2,3),Variant.V("8 人",3,3,2),Variant.V("9 人",3,3,3)]});
class Room{
 static DefaultPort=47800;
 static DefaultReply=2;
 static WaitSeconds=20;
 static IdleSeconds=10;
 static SubstituteLevel=1;
 box=new BlockingCollection();
 single=false;
 loadDeck=null;
 rng=null;
 pace=0;
 seats=[];
 listener=null;
 engine=null;
 stop=false;
 seq=0;
 paused=false;
 variant=2;
 time=0;
 reply=2;
 roles=false;
 mixed=false;
 supply=false;
 noSwap=false;
 pickFaction=false;
 pickRole=false;
 LoadMixed=null;
 answers=new Map([]);
 get CurrentEngine(){
return this.engine;
}
 static ErrorLog=null;
 Watch=null;
 AddHost(name){
let a,b;
LocalLink.Pair({get v(){return a;},set v($){a=$;}},{get v(){return b;},set v($){b=$;}});
this.seats.push($init(new Room_Seat(),$o1=>{$o1.Kind=SeatKind.Human;$o1.Name=Room.Clean(name);$o1.Host=true;$o1.Link=a;}));
this.Hook(a);
this.Resize(Variant.All[this.variant].Players);
return b;
}
 Preset(v,useRoles,mix,sup,tm,pf,pr,rp,off=false){
this.noSwap=off;
if(v>=0&&v<Variant.All.length){this.variant=v;}
this.roles=useRoles;
this.mixed=mix&&this.LoadMixed!=null;
this.supply=sup;
this.time=Math.max(0,Math.min(Room.Turns.length-1,tm));
this.reply=Math.max(0,Math.min(Room.Replies.length-1,rp));
this.pickFaction=pf;
this.pickRole=pr;
}
 SetSupply(on){
this.supply=on;
}
 SetVariant(index,useRoles){
this.variant=index;
this.roles=useRoles;
}
 AddAi(name,lv){
this.seats.push($init(new Room_Seat(),$o1=>{$o1.Kind=SeatKind.Ai;$o1.Name=name;$o1.Level=lv;}));
}
 Listen(port){
this.listener=new TcpListener(IPAddress.Any,port);
this.listener.Start();
$init(new Thread((async ()=>{
try{
while(!this.stop){
let l=new TcpLink((await this.listener.AcceptTcpClient()));
this.Hook(l);
l.Start();
}
}catch($e){{}}
})),$o1=>{$o1.IsBackground=true;$o1.Name="net-accept";}).Start();
}
 Start(){
$init(new Thread($m(this,"Main")),$o1=>{$o1.IsBackground=true;$o1.Name="room";}).Start();
}
 Stop(){
this.stop=true;
this.box.Add(new Room_In());
}
 Hook(l){
$ev(l,"Received",((s,m)=>this.box.Add($init(new Room_In(),$o1=>{$o1.Link=s;$o1.M=m;}))));
$ev(l,"Closed",((s)=>this.box.Add($init(new Room_In(),$o1=>{$o1.Link=s;$o1.Closed=true;}))));
}
 async Main(){
try{
while(true){
(await this.Lobby());
(await this.Game());
(await this.AfterGame());
}
}catch($e){if($e instanceof Room_Stopped){}else {let ex=$e;if(Room.ErrorLog!=null){Room.ErrorLog(ex);}
this.Broadcast($init(new Msg(),$o1=>{$o1.Kind="closed";$o1.Text="主機發生錯誤："+$s(ex.Message);}));}}finally{
this.Broadcast($init(new Msg(),$o1=>{$o1.Kind="closed";$o1.Text="房主已關閉房間";}));
try{
if(this.listener!=null){this.listener.Stop();}
}catch($e){{}}
for(let s of $it(this.seats)){if(s.Link!=null){s.Link.Close();}}
}
}
 async Lobby(){
this.SendLobby(null);
while(true){
let x=(await this.box.Take());
if(this.stop){throw new Room_Stopped();}
let s=this.SeatOf(x.Link);
if(x.Closed){
if(s==null){continue;}
if(s.Host){throw new Room_Stopped();}
s.Kind=SeatKind.Open;
s.Link=null;
s.Name=null;
this.SendLobby(null);
continue;
}
if(s==null){
if(x.M.Kind!=="hello"){continue;}
if(x.M.Version!=="4.8"){
this.Reject(x.Link,"遊戲版本不同：房主是 "+$s(GameVersion.Text)+"，你是"+$s((x.M.Version!=null&&$T.String_Contains(x.M.Version,".")?" v"+$s(x.M.Version):"更早的版本"))+"，請更新成相同版本");
continue;
}
let open=$L.FirstOrDefault(this.seats,((q)=>q.Kind===SeatKind.Open));
if(open==null){
this.Reject(x.Link,"房間已滿");
continue;
}
open.Kind=SeatKind.Human;
open.Name=this.Unique(Room.Clean(x.M.Name));
open.Token=x.M.Token;
open.Link=x.Link;
open.WantRole=Role.None;
open.WantFaction=Faction.None;
this.SendLobby(null);
continue;
}
if(x.M.Kind==="chat"){
this.Chat(this.seats.indexOf(s),x.M.Text);
continue;
}
if(x.M.Kind==="want"&&!this.single){
let f=x.M.Value2;
let r=x.M.Value;
s.WantFaction=f===Faction.Lurker||f===Faction.Bureau||f===Faction.Bystander?f:Faction.None;
s.WantRole=$L.Any(Roles.All,((q)=>q.Id===r))?r:Role.None;
this.SendLobby(null,s);
continue;
}
if(!s.Host){continue;}
if(x.M.Kind==="variant"&&x.M.Value>=0&&x.M.Value<Variant.All.length){
this.variant=x.M.Value;
this.Resize(Variant.All[this.variant].Players);
this.SendLobby(null);
}
else {if(x.M.Kind==="roles"){
this.roles=x.M.Value===1;
this.SendLobby(null);
}
else {if(x.M.Kind==="mixed"){
this.mixed=x.M.Value===1&&this.LoadMixed!=null;
this.SendLobby(null);
}
else {if(x.M.Kind==="pickfaction"){
this.pickFaction=x.M.Value===1;
this.SendLobby(null);
}
else {if(x.M.Kind==="swap"){
this.noSwap=x.M.Value!==1;
this.SendLobby(null);
}
else {if(x.M.Kind==="supply"){
this.supply=x.M.Value===1;
this.SendLobby(null);
}
else {if(x.M.Kind==="time"){
this.time=Math.max(0,Math.min(Room.Turns.length-1,x.M.Value));
this.SendLobby(null);
}
else {if(x.M.Kind==="reply"){
this.reply=Math.max(0,Math.min(Room.Replies.length-1,x.M.Value));
this.SendLobby(null);
}
else {if(x.M.Kind==="pickrole"){
this.pickRole=x.M.Value===1;
this.SendLobby(null);
}
else {if(x.M.Kind==="seat"&&x.M.Seat>0&&x.M.Seat<this.seats.length){
let t=this.seats[x.M.Seat];
if(t.Kind===SeatKind.Human){
this.Reject(t.Link,"你已被房主移出房間");
t.Link=null;
}
if(x.M.Value===2||this.single){this.MakeAi(t,Math.max(0,Math.min(3,x.M.Value2)));}
else {
t.Kind=SeatKind.Open;
t.Name=null;
}
this.SendLobby(null);
}
else {if(x.M.Kind==="start"){
this.wantRole=this.single?x.M.Value:Role.None;
this.wantFaction=this.single?x.M.Value2:Faction.None;
if($L.Any(this.seats,((q)=>q.Kind===SeatKind.Open))){
this.SendLobby("還有空位，請等待玩家加入，或改由電腦補位");
continue;
}
return;
}}}}}}}}}}}
}
}
 Resize(n){
while(this.seats.length>n){
let t=($L.LastOrDefault(this.seats,((q)=>q.Kind!==SeatKind.Human))??this.seats[this.seats.length-1]);
if(t.Kind===SeatKind.Human){this.Reject(t.Link,"房間人數已減少");}
$C.remove(this.seats,t);
}
while(this.seats.length<n){
let t=new Room_Seat();
if(this.single){this.MakeAi(t,AiLevel.Normal);}
this.seats.push(t);
}
}
 MakeAi(t,lv){
t.Kind=SeatKind.Ai;
t.Level=lv;
t.Link=null;
t.Name=null;
}
 NameAis(){
let n=1;
for(let t of $it($L.Where(this.seats,((q)=>q.Kind===SeatKind.Ai)))){
while($L.Any(this.seats,((q)=>q.Kind===SeatKind.Human&&q.Name==="電腦"+n))){n++;}
t.Name="電腦"+n++;
}
}
 SendLobby(text,only=null){
this.NameAis();
let l=$L.ToList($L.Select(this.seats,((q)=>$init(new LobbySeat(),$o1=>{$o1.Kind=q.Kind;$o1.Name=q.Name;$o1.Level=q.Level;$o1.Host=q.Host;}))));
for(let i=0;i<this.seats.length;i++){if(only==null||this.seats[i]===only){this.Send(this.seats[i],$init(new Msg(),$o1=>{$o1.Kind="lobby";$o1.Seat=i;$o1.Lobby=l;$o1.Text=text;$o1.Value=this.variant;$o1.Value2=this.roles?1:0;$o1.Mixed=this.mixed;$o1.Supply=this.supply;$o1.NoSwap=this.noSwap;$o1.Time=this.time;$o1.Reply=this.reply;$o1.PickFaction=this.pickFaction;$o1.PickRole=this.pickRole;$o1.WantFaction=this.seats[i].WantFaction;$o1.WantRole=this.seats[i].WantRole;}));}}
}
 static Clean(s){
s=$T.String_Trim($T.newString($L.ToArray($L.Where(((s??"")),((c)=>!$T.Char_IsControl(c))))));
return s.length===0?"玩家":s.length>8?$T.String_Substring(s,0,8):s;
}
 Unique(s){
let r=s;
for(let i=2;$L.Any(this.seats,((q)=>q.Name===r));i++){r=$s(s)+i;}
return r;
}
 Reject(l,why){
if(l==null){return;}
l.Send($init(new Msg(),$o1=>{$o1.Kind="reject";$o1.Text=why;}));
l.Close();
}
 SeatOf(l){
return l==null?null:$L.FirstOrDefault(this.seats,((q)=>q.Link===l));
}
 Send(s,m){
if(s.Link!=null){s.Link.Send(m);}
}
 Broadcast(m){
for(let s of $it(this.seats)){this.Send(s,m);}
}
 async Game(){
let deck;
try{
deck=this.mixed?this.LoadMixed():this.loadDeck();
}catch($e){{let ex=$e;this.SendLobby("無法讀取牌組："+$s(ex.Message));
(await this.Lobby());
(await this.Game());
return;}}
(await this.PlayGame(deck));
}
 wantRole=Role.None;
 wantFaction=Faction.None;
 async PlayGame(deck){
let ps=$L.ToList($L.Select(this.seats,((s,i)=>$init(new PlayerState(),$o1=>{$o1.Seat=i;$o1.Name=s.Name;$o1.Kind=s.Kind;$o1.Level=s.Level;}))));
for(let i=0;i<this.seats.length;i++){
this.seats[i].Ack=this.seq;
this.seats[i].Pending=null;
if(this.single&&this.seats[i].Host){
ps[i].WantRole=this.wantRole;
ps[i].WantFaction=this.wantFaction;
}
if(!this.single&&this.seats[i].Kind===SeatKind.Human){
if(this.pickFaction&&(this.seats[i].WantFaction!==Faction.Bystander||Variant.All[this.variant].Bystander>0)){ps[i].WantFaction=this.seats[i].WantFaction;}
if(this.pickRole){ps[i].WantRole=this.seats[i].WantRole;}
}
this.seats[i].Sub=false;
this.seats[i].Late=0;
this.seats[i].Brain=new AiBrain(i,this.seats[i].Kind===SeatKind.Ai?this.seats[i].Level:Room.SubstituteLevel,new Random(this.rng.Next()));
}
this.paused=false;
this.bankTurn=(-1);
this.engine=$init(new Engine(ps,deck,this,this.rng,Variant.All[this.variant],this.roles),$o1=>{$o1.Supply=this.supply;$o1.NoSwap=this.noSwap;});
(await this.engine.Run());
}
 async AfterGame(){
while(true){
this.RunReplies();
let x;
if(!(await this.box.TryTake({get v(){return x;},set v($){x=$;}},200))){continue;}
if(this.stop){throw new Room_Stopped();}
let s=this.SeatOf(x.Link);
if(x.Closed){
if(s!=null){
if(s.Host){throw new Room_Stopped();}
s.Link=null;
}
continue;
}
if(s==null){
if(x.M.Kind==="hello"){this.Rejoin(x);}
continue;
}
if(x.M.Kind==="emote"){
this.Say(this.seats.indexOf(s),x.M.Value);
continue;
}
if(x.M.Kind==="chat"){
this.Chat(this.seats.indexOf(s),x.M.Text);
continue;
}
if(s.Host&&x.M.Kind==="again"){
this.replies.length=0;
for(let q of $it(this.seats)){if(q.Kind===SeatKind.Human&&q.Link==null){
q.Kind=SeatKind.Open;
q.Name=null;
}}
return;
}
}
}
 async Emit(e,visibleTo){
this.seq++;
if(this.Watch!=null){this.Watch(e);}
for(let i=0;i<this.seats.length;i++){
let x=e;
if(visibleTo!=null&&!$C.has(visibleTo,i)){
x=e.Clone();
x.Card=null;
x.Cards=null;
x.Factions=null;
}
this.seats[i].Brain.Observe(x,this.engine.ViewFor(i));
if(this.seats[i].Kind===SeatKind.Human){this.Send(this.seats[i],$init(new Msg(),$o1=>{$o1.Kind="event";$o1.Seq=this.seq;$o1.Event=x;$o1.View=this.engine.ViewFor(i);}));}
}
this.Moment(e);
if(this.single){this.React(e);}
if(e.Type===Ev.GameOver){
this.replies.length=0;
return;
}
let w=Stopwatch.StartNew();
while($L.Any(this.seats,((s)=>s.Link!=null&&s.Ack<this.seq))&&w.ElapsedMilliseconds<20000||this.paused){(await this.Pump(100));}
}
 async Ask(asks){
this.answers=new Map([]);
let due=new Map([]);
let thought=new Map([]);
for(let q of $it(asks)){
let s=this.seats[q.Seat];
q.Auto=false;
if(this.single){q.Timeout=0;}
else {if(q.Timeout>0){q.Timeout=Room.Replies[this.reply];}
else {if(this.time>0){
let mine=this.Banked(q);
if(mine&&this.bankTurn!==this.engine.TurnNo){
this.bankTurn=this.engine.TurnNo;
this.bank=Room.Turns[this.time];
if(s.Late>=2){this.bank=Math.min(this.bank,10);}
}
q.Timeout=mine?Math.trunc(Math.ceil(Math.max(0,this.bank))):q.Kind===AskKind.Role||q.Kind===AskKind.Mulligan?Room.Starts[this.time]:Room.Others[this.time];
q.Auto=true;
if(!mine&&s.Late>=2){q.Timeout=Math.min(q.Timeout,10);}
}}}
if(s.Auto||q.Auto&&q.Timeout<=0){
let a=s.Brain.Decide(q,this.engine.ViewFor(q.Seat));
a.AskId=q.Id;
if(!Engine.Valid(q,a)){a=AiBrain.Fallback(q);}
$ds(thought,q.Seat,a);
let t=q.Kind===AskKind.Respond&&a.OptionId<0?(this.single?0:0.6+this.rng.NextDouble()*1.4):q.Kind===AskKind.Respond?0.5+this.rng.NextDouble():0.6+this.rng.NextDouble()*0.6;
$ds(due,q.Seat,t*this.pace);
}
else {
s.Pending=q;
s.Shown=false;
s.Elapsed=0;
s.Unshown=0;
this.Send(s,$init(new Msg(),$o1=>{$o1.Kind="ask";$o1.Ask=q;}));
}
}
let clock=0,held=0;
let told=(-1);
let w=Stopwatch.StartNew();
let lastT=0;
this.nudged=false;
while(true){
for(let d of $it(due)){if(d.Value<=clock&&!this.answers.has(d.Key)){$ds(this.answers,d.Key,$dg(thought,d.Key));}}
if(this.answers.size>=asks.length){break;}
(await this.Pump(40));
let now=w.Elapsed.TotalSeconds,dt=now-lastT;
lastT=now;
if(this.paused){continue;}
for(let q of $it(asks)){
let s=this.seats[q.Seat];
if(!s.Auto&&s.Link==null&&!this.answers.has(q.Seat)){
s.Pending=null;
$ds(this.answers,q.Seat,AiBrain.Fallback(q));
}
}
clock+=dt;
let open=$L.ToList($L.Where(asks,((q)=>q.Timeout===0&&this.seats[q.Seat].Pending===q)));
if(!this.single&&open.length>0){
held+=dt;
let sec=Math.trunc(held);
if(sec>=20&&sec!==told){
told=sec;
this.Broadcast($init(new Msg(),$o1=>{$o1.Kind="waiting";$o1.Value=sec;$o1.Value2=$L.Any(open,((q)=>!this.seats[q.Seat].Host))?1:0;$o1.Text=open[0].Kind===AskKind.Respond?open.length+" 位玩家回應":$T.String_Join("、",$L.Select(open,((q)=>this.seats[q.Seat].Name)));}));
}
if(this.nudged){
this.nudged=false;
for(let q of $it($L.Where(open,((k)=>!this.seats[k.Seat].Host)))){this.Overdue(q,q.Kind!==AskKind.Respond);}
held=0;
told=(-1);
}
}
for(let q of $it(asks)){
let s=this.seats[q.Seat];
if(q.Timeout===0||s.Pending!==q){continue;}
if(s.Shown){
s.Elapsed+=dt;
if(q.Auto&&this.Banked(q)){this.bank-=dt;}
}
else {s.Unshown+=dt;}
if(s.Elapsed>q.Timeout+1.5||s.Unshown>30){
if(q.Auto){
s.Late++;
if(this.Banked(q)){this.bank=0;}
}
this.Overdue(q,q.Auto);
}
}
}
if(told>=0){this.Broadcast($init(new Msg(),$o1=>{$o1.Kind="waiting";$o1.Value=0;}));}
return this.answers;
}
 bank=0;
 bankTurn=(-1);
 nudged=false;
 Banked(q){
return q.Kind!==AskKind.Role&&q.Kind!==AskKind.Mulligan&&this.engine.TurnSeat===q.Seat;
}
 Overdue(q,ai){
let s=this.seats[q.Seat];
s.Pending=null;
let late=$init(new Answer(),$o1=>{$o1.AskId=q.Id;$o1.OptionId=(-1);});
if(ai){
late=s.Brain.Decide(q,this.engine.ViewFor(q.Seat));
late.AskId=q.Id;
if(!Engine.Valid(q,late)){late=AiBrain.Fallback(q);}
}
$ds(this.answers,q.Seat,late);
this.Send(s,$init(new Msg(),$o1=>{$o1.Kind="askdone";$o1.Value=q.Id;}));
}
 replies=[];
 life=Stopwatch.StartNew();
 rival=(-1);
 static ChatLength=60;
 Chat(seat,text){
if(seat<0){return;}
text=$T.String_Trim($T.newString($L.ToArray($L.Where(((text??"")),((c)=>!$T.Char_IsControl(c))))));
if(text.length===0){return;}
if(text.length>60){text=$T.String_Substring(text,0,60);}
let s=this.seats[seat];
let now=this.life.Elapsed.TotalSeconds;
$C.removeAll(s.Typed,((t)=>now-t>10));
if(s.Typed.length>=8){return;}
s.Typed.push(now);
this.Broadcast($init(new Msg(),$o1=>{$o1.Kind="chat";$o1.Seat=seat;$o1.Name=s.Name;$o1.Text=text;}));
}
 Say(seat,kind){
if(seat<0||kind<0||kind>=Emotes.Names.length||this.engine==null||!this.engine.Started){return;}
let s=this.seats[seat];
let now=this.life.Elapsed.TotalSeconds;
$C.removeAll(s.Said,((t)=>now-t>12));
if(s.Said.length>=4||s.Said.length>0&&now-s.Said[s.Said.length-1]<1.5){return;}
s.Said.push(now);
this.Broadcast($init(new Msg(),$o1=>{$o1.Kind="emote";$o1.Seat=seat;$o1.Value=kind;}));
if(this.single){this.Answer1(kind);}
}
 RunReplies(){
if(this.replies.length===0||this.paused){return;}
let now=this.life.Elapsed.TotalSeconds;
for(let r of $it($L.ToList($L.Where(this.replies,((x)=>x.At<=now))))){
$C.remove(this.replies,r);
this.Broadcast($init(new Msg(),$o1=>{$o1.Kind="emote";$o1.Seat=r.Seat;$o1.Value=r.Kind;}));
}
}
 Plan(seat,kind,delay){
let at=this.life.Elapsed.TotalSeconds+delay;
if(this.replies.length>0){at=Math.max(at,$L.Max(this.replies,((r)=>r.At))+2.2);}
this.replies.push($init(new Room_Reply(),$o1=>{$o1.At=at;$o1.Seat=seat;$o1.Kind=kind;}));
}
 Answer1(kind){
let ai=$L.ToList($L.Where($L.Range(0,this.seats.length),((i)=>this.seats[i].Kind===SeatKind.Ai&&(this.engine.P[i].Alive||this.engine.Over))));
if(ai.length===0){return;}
this.replies.length=0;
let first=$C.has(ai,this.rival)&&this.rng.Next(100)<60?this.rival:ai[this.rng.Next(ai.length)];
$C.remove(ai,first);
this.Plan(first,this.ReplyTo(kind),1+this.rng.NextDouble()*0.9);
if(ai.length>0&&this.rng.Next(100)<(kind===0||kind===3?55:25)){this.Plan(ai[this.rng.Next(ai.length)],this.ReplyTo(kind),2);}
}
 ReplyTo(kind){
let r=this.rng.Next(100);
switch(kind){
case 1:
return r<70?1:0;
case 2:
return r<50?1:r<80?4:2;
case 4:
return r<55?2:4;
default:
return kind;
}
}
 lastLine=(-99);
 lastLineBy=(-1);
 Moment(e){
if(this.pace<=0||this.engine==null){return;}
if(e.Type===Ev.GameStart){
if(!this.single){this.replies.length=0;}
this.lastLineBy=(-1);
return;
}
let a=e.Seat,t=e.Target;
let ai=((i)=>i>=0&&i<this.seats.length&&this.seats[i].Kind===SeatKind.Ai);
let black=((i)=>this.engine.P[i].Num(CardColor.Black));
let play=e.Type===Ev.PlayCard,skill=e.Type===Ev.Skill;
if(e.Type===Ev.Guarded){
if(ai(a)){this.Line(a,4,2.2);}
}
else {if((play&&e.Func===Func.Lock||skill&&$L.Contains(Room.Deadly,e.Skill))&&ai(a)&&t>=0&&t!==a&&this.seats[a].Brain.OutToKill(t)){this.Line(a,3,skill?1.2:0.5);}
else {if(play&&e.Func===Func.Burn&&ai(a)&&t===a&&black(a)>=2){this.Line(a,4,0.5);}
else {if(skill&&$L.Contains(Room.Lifesaving,e.Skill)&&ai(a)&&black(a)>=2){this.Line(a,4,1.2);}
else {if(play&&e.Func===Func.Burn&&ai(t)&&t!==a&&black(t)>=2){this.Line(t,1,0.9);}
else {if(play&&e.Func===Func.Expose&&ai(a)&&black(a)>=2&&this.Aimed(a,t)){this.Line(a,4,0.5);}
else {if(play&&e.Func===Func.Intercept&&ai(a)){
let tr=this.engine.ViewFor(a).Transit;
if(tr!=null&&tr.FaceUp&&tr.Card!=null&&tr.Card.Color!==CardColor.Black&&$L.Any(this.engine.P,((p)=>p.Alive&&p.Seat!==a&&p.Num(tr.Card.Color)>=2))){this.Line(a,2,0.5);}
}
else {if(skill&&Roles.IsLimit(e.Skill)&&ai(a)&&t>=0&&t!==a&&this.rng.Next(100)<50){this.Line(a,4,1.4);}}}}}}}}
}
 Aimed(seat,id){
let k=$L.FirstOrDefault(this.engine.ViewFor(seat).Stack,((x)=>x.Id===id));
return k!=null&&k.Target===seat;
}
 Line(seat,kind,delay){
let now=this.life.Elapsed.TotalSeconds;
if(now-this.lastLine<(seat===this.lastLineBy?7:3)){return;}
this.lastLine=now;
this.lastLineBy=seat;
this.replies.length=0;
this.Plan(seat,kind,delay);
}
 React(e){
let me=this.seats.findIndex(((s)=>s.Kind===SeatKind.Human));
if(me<0||this.pace<=0){return;}
if(e.Type===Ev.GameStart){
this.replies.length=0;
this.rival=(-1);
}
if(e.Type===Ev.PlayCard&&e.Target===me&&e.Func!==Func.Expose&&this.seats[e.Seat].Kind===SeatKind.Ai){this.rival=e.Seat;}
if(e.Type===Ev.Receive&&e.Seat===me&&e.Target>=0&&e.Target!==me){this.rival=e.Target;}
if(this.replies.length>0){return;}
let r=this.rng.Next(100);
let ai=((i)=>i>=0&&this.seats[i].Kind===SeatKind.Ai);
if(e.Type===Ev.GameStart&&r<70){this.Plan(this.seats.findIndex(((s)=>s.Kind===SeatKind.Ai))+this.rng.Next($L.Count(this.seats,((s)=>s.Kind===SeatKind.Ai))),0,6);}
else {if(e.Type===Ev.Receive&&e.Flag&&e.Card.Has(CardColor.Black)&&ai(e.Seat)&&e.Target!==e.Seat&&r<18){this.Plan(e.Seat,4,0.4);}
else {if(e.Type===Ev.Rescue&&ai(e.Target)){this.Plan(e.Target,1,0.6);}
else {if(e.Type===Ev.Burned&&ai(e.Target)&&e.Seat!==e.Target&&r<35){this.Plan(e.Target,1,0.6);}
else {if(e.Type===Ev.Death&&ai(e.Seat)&&r<60){this.Plan(e.Seat,3,0.6);}}}}}
}
 async Pump(ms){
this.RunReplies();
let x;
if(!(await this.box.TryTake({get v(){return x;},set v($){x=$;}},ms))){return;}
if(this.stop){throw new Room_Stopped();}
let s=this.SeatOf(x.Link);
let i=this.seats.indexOf(s);
if(x.Closed){
if(s==null){return;}
if(s.Host){throw new Room_Stopped();}
s.Link=null;
this.engine.P[i].Connected=false;
this.UpdatePause();
return;
}
if(s==null){
if(x.M.Kind==="hello"){this.Rejoin(x);}
return;
}
switch(x.M.Kind){
case "ack":
s.Ack=Math.max(s.Ack,x.M.Seq);
break;
case "shown":
if(s.Pending!=null&&s.Pending.Id===x.M.Value){s.Shown=true;}
break;
case "answer":
if(s.Pending==null||x.M.Answer==null||x.M.Answer.AskId!==s.Pending.Id||!Engine.Valid(s.Pending,x.M.Answer)){break;}
if(s.Pending.Auto||x.M.Answer.OptionId>=0){s.Late=0;}
s.Pending=null;
$ds(this.answers,i,x.M.Answer);
break;
case "takeover":
if(s.Host){this.TakeOver();}
break;
case "nudge":
if(s.Host){this.nudged=true;}
break;
case "emote":
this.Say(i,x.M.Value);
break;
case "chat":
this.Chat(i,x.M.Text);
break;
case "hold":
if(this.single){this.paused=x.M.Value===1;}
break;
}
}
 Rejoin(x){
let s=$L.FirstOrDefault(this.seats,((q)=>q.Kind===SeatKind.Human&&!q.Host&&q.Token===x.M.Token&&!$T.String_IsNullOrEmpty(q.Token)));
if(s==null){
let n=Room.Clean(x.M.Name);
let gone=$L.ToList($L.Where(this.seats,((q)=>q.Kind===SeatKind.Human&&!q.Host&&q.Link==null)));
s=($L.FirstOrDefault(gone,((q)=>q.Name===n))??$L.FirstOrDefault(gone,((q)=>$T.String_StartsWith(q.Name,n))));
if(s!=null&&x.M.Version==="4.8"){s.Token=x.M.Token;}
else {s=null;}
}
if(s==null){
this.Reject(x.Link,"遊戲已經開始，無法加入");
return;
}
if(s.Link!=null){
let old=s.Link;
s.Link=null;
old.Close();
}
s.Link=x.Link;
s.Late=0;
s.Ack=this.seq;
let i=this.seats.indexOf(s);
this.engine.P[i].Connected=true;
if(s.Sub){
s.Sub=false;
this.engine.P[i].Auto=false;
this.Broadcast($init(new Msg(),$o1=>{$o1.Kind="info";$o1.Text=$s(s.Name)+"回來了，恢復自己操作";}));
}
this.Send(s,$init(new Msg(),$o1=>{$o1.Kind="resync";$o1.View=this.engine.ViewFor(i);}));
if(s.Pending!=null){
s.Shown=false;
s.Elapsed=0;
s.Unshown=0;
this.Send(s,$init(new Msg(),$o1=>{$o1.Kind="ask";$o1.Ask=s.Pending;}));
}
this.UpdatePause();
}
 TakeOver(){
for(let i=0;i<this.seats.length;i++){
let s=this.seats[i];
if(s.Kind!==SeatKind.Human||s.Link!=null||s.Sub||!this.engine.P[i].Alive){continue;}
s.Sub=true;
this.engine.P[i].Auto=true;
this.Broadcast($init(new Msg(),$o1=>{$o1.Kind="info";$o1.Text=$s(s.Name)+"暫時由電腦接手";}));
if(s.Pending==null){continue;}
let q=s.Pending;
s.Pending=null;
let a=s.Brain.Decide(q,this.engine.ViewFor(i));
a.AskId=q.Id;
$ds(this.answers,i,Engine.Valid(q,a)?a:AiBrain.Fallback(q));
}
this.UpdatePause();
}
 UpdatePause(){
let gone=$L.ToList($L.Select($L.Where(this.seats,((q,i)=>q.Kind===SeatKind.Human&&q.Link==null&&!q.Sub&&this.engine.P[i].Alive)),((q)=>q.Name)));
this.paused=gone.length>0;
this.Broadcast($init(new Msg(),$o1=>{$o1.Kind="pause";$o1.Value=this.paused?1:0;$o1.Text=$T.String_Join("、",gone);}));
}
 constructor(single,loadDeck,pace=1,seed=null){this.single=single;
this.loadDeck=loadDeck;
this.pace=pace;
this.rng=(seed!=null)?new Random(seed):new Random();}
}
$lazy(Room,{
 Turns:()=>[0,45,90,180],
 Others:()=>[0,15,20,30],
 Starts:()=>[0,20,30,60],
 Replies:()=>[0,5,10,20],
 Deadly:()=>[Skill.XueRan,Skill.ChouHen,Skill.HeiWen,Skill.ShaYi,Skill.TangLang,Skill.LiangJian],
 Lifesaving:()=>[Skill.HeJin,Skill.AiQing,Skill.DianShe,Skill.JiZhi,Skill.TouLong]});
class Room_Seat{
 Kind=0;
 Name=null;
 Token=null;
 Level=0;
 Link=null;
 Host=false;
 Ack=0;
 Pending=null;
 Shown=false;
 Elapsed=0;
 Unshown=0;
 Brain=null;
 WantRole=Role.None;
 WantFaction=Faction.None;
 Said=[];
 Typed=[];
 Late=0;
 Sub=false;
 get Auto(){
return this.Kind===SeatKind.Ai||this.Sub;
}
}
class Room_In{
 Link=null;
 M=null;
 Closed=false;
}
class Room_Stopped extends Exception{
}
class Room_Reply{
 At=0;
 Seat=0;
 Kind=0;
}
class Anim{
 static hold=false;
 static Hold(on){
if(Anim.hold===on){return;}
Anim.hold=on;
for(let t of $it(Anim.list)){if(on){t.W.Stop();}
else {t.W.Start();}}
}
 static Hurry=false;
 static Run(ms,f,ease=true){
let g=ease?(((x)=>f(x<0.5?4*x*x*x:1-Math.pow((-2)*x+2,3)/2))):f;
let t=$init(new Anim_T(),$o1=>{$o1.Ms=Math.max(1,ms/Settings.Speed);$o1.F=g;$o1.W=Anim.hold?new Stopwatch():Stopwatch.StartNew();$o1.Done=new TaskCompletionSource();});
g(0);
if(Anim.list.length===0){$ev(CompositionTarget,"Rendering",$m(Anim,"Tick"));}
Anim.list.push(t);
return t.Done.Task;
}
 static Wait(ms){
return Anim.Run(ms,((x)=>{

}),false);
}
 static Tick(s,e){
for(let t of $it(Anim.list.slice())){
let p=Anim.Hurry?1:Math.min(1,t.W.Elapsed.TotalMilliseconds/t.Ms);
t.F(p);
if(p>=1){
$C.remove(Anim.list,t);
t.Done.TrySetResult(true);
}
}
if(Anim.list.length===0){$evoff(CompositionTarget,"Rendering",$m(Anim,"Tick"));}
}
 static Lerp(a,b,t){
return a+(b-a)*t;
}
}
$lazy(Anim,{
 list:()=>[]});
class Anim_T{
 Ms=0;
 F=null;
 W=null;
 Done=null;
}
class App{
 static Win=null;
 static Main(){
let app=new Application();
$ev(app,"DispatcherUnhandledException",((s,e)=>{
App.Log(e.Exception);
MessageBox.Show("發生未預期的錯誤，詳細內容已寫入：\n"+$s(App.LogFile)+"\n\n"+$s(e.Exception.Message),"風聲",MessageBoxButton.OK,MessageBoxImage.Warning);
e.Handled=true;
}));
$ev(AppDomain.CurrentDomain,"UnhandledException",((s,e)=>App.Log(e.ExceptionObject)));
Room.ErrorLog=$m(App,"Log");
Settings.Load();
App.Win=new MainWindow();
app.Run(App.Win);
Settings.Save();
}
 static get LogFile(){
return IOPath.Combine(Settings.Folder,"error.log");
}
 static Log(ex){
try{
File.AppendAllText(App.LogFile,$s($T.DateTime.Now)+"\r\n"+$s(ex)+"\r\n\r\n");
}catch($e){{}}
}
}
class View{
 static Least=1440;
 static Most=2010;
 static get Extra(){
return View.W-1440;
}
 static Dual=false;
 static DualLeast=1640;
 static get Side(){
return View.Dual?500+Math.min(110,Math.max(0,$T.Round((View.W-1640)*0.3))):300+Math.min(90,$T.Round(View.Extra*0.2));
}
 static get Table(){
return View.W-View.Side;
}
 static get Ui(){
return Settings.UiSize===0?0.9:Settings.UiSize===2?1.15:1;
}
 static Changed=null;
 static Fit(w,h){
let a=Settings.Aspect===1?1.7777777777777777:Settings.Aspect===2?2.3333333333333335:Settings.Aspect===3||h<=0?0:w/h,n=$T.Round(Math.max(View.Dual?1640:1440,Math.min(2010,860*a)));
if(Math.abs(n-View.W)<2){return;}
View.W=n;
View.Tell();
}
 static Tell(){
if(View.Changed!=null){View.Changed();}
}
}
$lazy(View,{
 W:()=>1440,
 Aspects:()=>["自動填滿","16：9","21：9","原本比例"],
 Sizes:()=>["小","標準","大"]});
class MainWindow extends Window{
 host=$init(new Grid(),$o1=>{$o1.Width=1440;$o1.Height=860;$o1.ClipToBounds=true;$o1.Background=Theme.Felt;});
 winW=0;
 winH=0;
 Refit(w,h){
this.winW=w;
this.winH=h;
let old=View.W;
View.Fit(w,h);
this.host.Width=View.W;
if(old!==View.W&&this.host.Children.Count>0&&(this.host.Children[0] instanceof MenuPage)){this.Show(new MenuPage(null));}
}
 Again(){
this.Refit(this.winW,this.winH);
}
 SetDual(on){
if(View.Dual===on){return;}
View.Dual=on;
let old=View.W;
this.Again();
if(View.W===old){View.Tell();}
}
 ToggleFull(){
let on=this.WindowStyle!==WindowStyle.None;
this.WindowState=WindowState.Normal;
this.WindowStyle=on?WindowStyle.None:WindowStyle.SingleBorderWindow;
if(on){this.WindowState=WindowState.Maximized;}
}
 Show(page){
let old=this.host.Children.Count>0?$as(this.host.Children[0],$T.IDisposable):null;
if(this.host.Children.Count>0&&this.host.Children[0]!==this.curtain){this.host.Children.RemoveAt(0);}
this.host.Children.Insert(0,page);
if(old!=null){$T.IDisposable_Dispose(old);}
}
 curtain=null;
 Gate(swap){
this.Curtain($m(GamePage,"Gate"),swap);
}
 Depart(swap){
this.Curtain($m(GamePage,"Depart"),swap);
}
 Regroup(swap){
this.Curtain($m(GamePage,"Regroup"),swap);
}
 async Curtain(play,swap){
if(this.curtain!=null){this.host.Children.Remove(this.curtain);}
let was=View.W;
let inner=new Canvas();
let c=this.curtain=$init(new Canvas(),$o1=>{$o1.Width=was;$o1.Height=860;$o1.HorizontalAlignment=HorizontalAlignment.Left;$o1.VerticalAlignment=VerticalAlignment.Top;$o1.Background=Brushes.Transparent;$o1.RenderTransformOrigin=new Point(0,0.5);{let $p2=$o1.Children;$p2.Add(inner);}});
this.host.Children.Add(c);
let go=(()=>{
swap();
let k=View.W/was;
if(k!==1){c.RenderTransform=new ScaleTransform(k,Math.max(1,k));}
});
try{
(await play(inner,go));
}catch($e){{let ex=$e;App.Log(ex);}}finally{
this.host.Children.Remove(c);
if(this.curtain===c){this.curtain=null;}
}
}
 OnClosed(e){
Session.Leave();
super.OnClosed(e);
}
 constructor(){super();this.Title="風聲　"+$s(GameVersion.Text);
this.Width=1300;
this.Height=815;
this.MinWidth=900;
this.MinHeight=560;
this.WindowStartupLocation=WindowStartupLocation.CenterScreen;
this.Background=Theme.Ink;
this.FontFamily=Theme.Font;
this.Foreground=Theme.Paper;
this.Content=$init(new Viewbox(),$o1=>{$o1.Child=this.host;$o1.Stretch=Stretch.Uniform;});
$ev(this,"SizeChanged",((s,e)=>{
let c=this.Content;
this.Refit(c.ActualWidth,c.ActualHeight);
}));
this.Show(new MenuPage(null));}
}
class BurnData{
 static Cols=9;
 static Rows=8;
}
$lazy(BurnData,{
 Shape:()=>["M0,0 0,254.5 169.5,254.5 169.5,0Z","M0,0 0,254.5 169.5,254.5 169.5,0 148.5,0 147.5,1.5 146.5,0Z","M0,0 0,254.5 105,254.5 107,252 111.5,251.5 114,253 116,253 117,254.5 169.5,254.5 169.5,67 167,65 169.5,62.5 169.5,0 166,0 165,1.5 163.5,0 152,0 147,4 144.5,2 144,0Z","M0,0 0,254.5 82,254.5 83,253.5 84.5,254.5 88.5,254.5 90.5,252 91.5,252 93.5,254.5 103.5,254.5 105,251 108.5,250 114,251 117,252.5 118.5,254.5 169.5,254.5 169.5,68.5 166,68 164.5,65.5 166.5,62.5 167.5,58.5 169.5,57.5 169.5,7.5 165.5,8.5 164.5,7 165,4.5 162.5,3 160,0 153.5,0 153,1.5 148.5,6 146,6.5 145,8 142.5,6.5 143.5,3 140.5,0Z","M0,0 0,254.5 81,254.5 81,253 82,252 84.5,251.5 87.5,252.5 90,250.5 92.5,250.5 96.5,254.5 98.5,254.5 103.5,248.5 106,248.5 107.5,247.5 109.5,247.5 118.5,252 119.5,254.5 169.5,254.5 169.5,73 168,70.5 166.5,70 163.5,66.5 164,63 166,59.5 166,56.5 169.5,55.5 169.5,35.5 166,35.5 167,34 166,31 167,29 169.5,27.5 169.5,10 164.5,10 161.5,6 162,4.5 159.5,2.5 156,2.5 155,1 154,4.5 151.5,5 149,7.5 147,8 146.5,9.5 142.5,9.5 141,8 141.5,3.5 138.5,0Z","M0,0 0,254.5 79.5,254.5 80,252 85,248 87,248.5 87.5,250.5 89.5,249 92,249 93.5,248 95.5,250 96,252 98,252 98,249.5 95.5,247.5 96.5,246.5 98.5,247.5 98,245 100.5,244 104.5,244.5 106.5,246.5 108.5,246 112,248.5 117,250.5 119.5,249.5 121,251.5 121,254.5 169.5,254.5 169.5,218 168.5,217 169.5,216 169.5,208 168.5,207.5 167.5,204.5 167.5,202.5 169.5,201.5 169.5,75 166.5,73 166,71 162.5,66.5 163.5,60.5 159.5,57.5 160,55 165.5,54 167,52.5 167.5,50.5 169.5,49.5 169.5,39.5 165,37.5 163.5,35.5 166,24.5 169.5,25.5 169.5,15.5 166,12 161.5,11 158,5.5 155,7 151,7 150,8.5 150,11.5 142,10.5 140,8.5 138,3 136,1.5 135.5,0Z","M0,0 0,254.5 78.5,254.5 79,251.5 81,248.5 80.5,245 82,243 84.5,243.5 86,246.5 91.5,247.5 94.5,245.5 95,243.5 96.5,242 100,242 103.5,243.5 106,243 114,248.5 117,248.5 120,246.5 122.5,248.5 122,252 123.5,254.5 169.5,254.5 169.5,219.5 167.5,218 167,215 169.5,212 169.5,210 168,209 165.5,204.5 166,202.5 169.5,200 169.5,105 168,103 169.5,101 169.5,89.5 167.5,86 167.5,77 165,73.5 164.5,70.5 160.5,65 161,60.5 158.5,58.5 157.5,55 159.5,53 164,52.5 167.5,48.5 169.5,48 169.5,41 164.5,39 160.5,33 163.5,30 163.5,25 162,22.5 169.5,22.5 166,15 164,13 160.5,12.5 157.5,9 155,8 153,8 152,9 153,12 151,13.5 142.5,11.5 139,8.5 138.5,6.5 136,4 134,0Z","M0,0 0,155 2.5,157 1.5,159.5 0,160.5 0,254.5 77,254.5 79,248.5 79.5,243.5 81,242 85,242 87.5,244.5 90,245.5 92.5,244.5 96.5,240.5 100,241 102.5,242.5 107.5,242.5 113.5,247.5 115.5,247.5 118.5,245 122,246 123.5,248 123.5,251 125.5,254.5 169.5,254.5 169.5,226.5 167.5,224.5 169.5,221.5 167.5,220 165,215.5 166.5,211.5 164.5,205 165,201 169.5,198.5 169.5,161.5 167.5,162.5 165,160 165,158.5 167,156.5 167,154.5 169.5,153 169.5,108 164,102 164,100.5 165,99.5 166.5,100.5 168,99.5 167,96.5 168,93.5 167,87.5 165,84 165,82 166,81 166,77 163.5,75 163.5,70.5 159.5,66 157.5,62 158,60.5 156.5,55.5 157,50.5 161.5,51 161.5,48.5 162.5,47.5 166,48.5 169.5,47 169.5,41.5 165.5,41.5 162,39 161.5,36 159.5,34 159.5,32 162,28 162,25.5 160.5,24.5 160.5,21.5 158.5,18.5 159.5,17.5 161,17.5 162.5,14.5 160,14 158.5,12 156.5,11.5 155,10 154,10 155,11.5 155,14.5 154,15.5 142,12 135,5 135,3.5 133,0ZM160,43.5 162,44 162.5,46.5 161.5,47.5 159.5,46.5Z","M164.5,44 164.5,45 166.5,47 169.5,46 169.5,42.5 166.5,42.5ZM0,0 0,154 2,154.5 4,158 4,160 2,162 0,162.5 0,169.5 1.5,171 2.5,174 2,177 0,178 0,254.5 76.5,254.5 77,247 78,246 78.5,243 80,241.5 85,241 87,242.5 89,242.5 90,241.5 92.5,242 96.5,239 102,241.5 108,241.5 113,246.5 114,246.5 117,243.5 122.5,245 125,248 125.5,251.5 127,252 128.5,254.5 169.5,254.5 169.5,228 166.5,225.5 167,221.5 165,218 163,216.5 162,212.5 164,207 163,200.5 164.5,198.5 167,198.5 169.5,197 169.5,164 166,164 163,160 163,157.5 165.5,155 165.5,153.5 168,151.5 169.5,152 169.5,113 168,112 166,106.5 162,101.5 163,98 164,97 165.5,97 165.5,94.5 166.5,93 166,88 163.5,83.5 164,78 160,74 162,72 162,70.5 155.5,62.5 156.5,57.5 153.5,52 153.5,50.5 158,47 158,43 160,41 158.5,36.5 158.5,30.5 160.5,28.5 159,22.5 157.5,21 155,20.5 151.5,15.5 149.5,15.5 139.5,11.5 134.5,6 132,0Z","M0,0 0,152.5 4,155 5.5,160 1.5,164.5 1.5,168.5 6.5,177.5 5.5,178.5 4,178 0,179.5 0,254.5 75.5,254.5 75.5,247 77.5,243 80,240.5 85.5,240 88,241 90.5,239 93.5,239.5 96,238 98.5,238 101.5,240.5 108,240.5 112.5,245 114,244.5 115.5,242 119.5,242 125,245.5 126.5,249.5 130,254.5 169.5,254.5 169.5,229.5 165.5,226.5 165,221 163.5,219.5 161.5,219.5 160,217 160.5,211.5 162.5,206 161.5,199.5 163,197.5 169.5,195.5 169.5,165.5 165,165 163,163 161.5,159.5 162,156 164,154.5 165,152 167,150.5 169.5,150 169.5,115 167,113 164,106 160,102 161.5,96 159.5,92.5 164,88 164,86.5 162.5,84 162,78 159,75 160.5,70.5 157.5,66 154.5,63.5 154.5,59.5 155.5,57 152.5,53 152.5,49.5 157,45 156,41 157.5,39.5 156.5,36.5 157.5,32.5 157,31 158.5,28.5 158.5,25.5 157,22.5 153.5,21.5 151,16.5 140.5,13 137.5,11 133.5,6.5 131,0Z","M0,0 0,150 4.5,154 6,157 6,160.5 3.5,164.5 3.5,166 6,168.5 5.5,174 7,176 8.5,176 9.5,177 9,179.5 7.5,180.5 4,179.5 0,180.5 0,189 1,189.5 1,191 0,191.5 0,254.5 74,254.5 75,252.5 74.5,247 77.5,241.5 81.5,239 82.5,237 87.5,237.5 89,236 92.5,238 97.5,236.5 103,240 110,240 111.5,243 119,239 120.5,239 122.5,242 126.5,245.5 128,250 131,253.5 131,254.5 169.5,254.5 169.5,238 168,237 168.5,233 165,230 163.5,223.5 158.5,218.5 159.5,210 161,207 161,204.5 159.5,201 164,195.5 165.5,195.5 167.5,194 167.5,192 169.5,190.5 169.5,175 167,173 169,168.5 167,166.5 163.5,166 161.5,163 161,155 166,149.5 169.5,148 169.5,128.5 166.5,128 166.5,124 169.5,121 169.5,116.5 166.5,115.5 166,112.5 163,107 159.5,103.5 160,97 157.5,93 159,90 162.5,87.5 162.5,85.5 161,83.5 161,80.5 158,74 159,70.5 156.5,66.5 153.5,64 154.5,57.5 151,53 151,49.5 152.5,46 150.5,44 153,42 154,45 155,45 155,43 153.5,42 155,38.5 155,35 153,33 156,30.5 157,28.5 156.5,25 151.5,22 151,18 150,17 136.5,12 135,9 131,5 130.5,1.5 129,0 99,0 97,2.5 95.5,2.5 94.5,1.5 94.5,0ZM156.5,84 158,84 159,85 158,88.5 154.5,88 154.5,86Z","M0,0 0,33 1.5,35.5 0,37.5 0,90 1.5,90 2.5,91 1.5,93 0,93 0,147 3,151.5 8,156 5,165 8.5,168 6.5,173.5 10.5,175.5 11.5,180.5 9.5,186.5 7.5,188 5.5,181.5 3,181 1.5,183 2,184.5 3.5,183 5.5,184 4.5,186 5,189 7,189 8,190.5 6.5,192 3.5,191.5 0,193 0,254.5 73,254.5 74,252.5 73,248 77,240.5 80,238.5 80,236 83,234 86.5,234.5 88,233.5 89.5,233.5 93,235.5 96.5,234.5 103,239 107.5,238.5 110.5,237 112.5,238 113.5,240 115,240 118,237.5 121,237.5 124.5,240.5 125,242.5 129,248 129.5,251 132,253 132.5,254.5 169.5,254.5 169.5,239.5 168.5,239.5 166.5,237.5 166.5,233.5 164,232.5 162,230.5 163.5,227.5 163,225 158,220.5 157,214.5 158.5,212.5 158.5,209 160,207 160,205.5 157,200.5 159.5,199 163,195 166,194 166.5,191 169.5,189.5 169.5,176 167,175.5 165,173.5 165,169 161.5,167 159.5,155 164,150 164,148.5 161.5,146.5 161.5,144.5 162.5,143.5 169.5,143.5 169.5,141.5 168.5,140.5 169.5,139 169.5,132.5 166,131.5 164.5,129.5 165,123.5 168,118.5 166,118.5 165,117.5 165,113 158,104.5 159,98 156.5,95 157,90.5 154,89.5 152,87.5 155,82 157,81.5 159,82.5 157.5,75.5 157.5,70.5 152.5,64.5 153.5,58.5 153,56.5 149.5,53 148,50 150,48 149,45 150,40.5 153.5,36.5 152,35 152,32 155,29 155,26 150.5,22.5 149,18 145,16 141.5,16 136,13 134.5,13 134,9.5 130.5,7.5 129.5,3 126.5,0 106.5,0 105.5,1.5 103,1.5 100,6.5 98,6.5 96,8.5 95,7.5 96,4.5 93.5,2.5 90,2.5 89.5,0 39.5,0 39,1 37.5,1 37,0Z","M0,0 0,31.5 2.5,34 2.5,37 0,39 0,44 1,44.5 1,45.5 0,46 0,88 3,88.5 4.5,90 4,92.5 2,94.5 0,95 0,101.5 3,100.5 4,101.5 3.5,104 0,105.5 0,144.5 9.5,156 9.5,157.5 6.5,162 7,165 11,166 12,167 12,168 9.5,170 9.5,173 13,172.5 14,173.5 14,174.5 12,176 12,178.5 13.5,180.5 11,185 11,190.5 5.5,194 3.5,194 2.5,196 0,196 0,254.5 72,254.5 72,246 75.5,241.5 75.5,240 78.5,238 79,235 81.5,233 86,233 89,231.5 92,232.5 96,232 103,238 105,238 109.5,235.5 115,237 118,235.5 120.5,235.5 128.5,244 130.5,247 130.5,250.5 133.5,254.5 169.5,254.5 169.5,241 166,238.5 165,235.5 161.5,232 161,229 162.5,226 159.5,223 156.5,222 155,215.5 157.5,212 158.5,205 156,202 156,199.5 159,198 162.5,194 164.5,193.5 166,190 169.5,188.5 169.5,177 167,177 164,174 163,170 160.5,167.5 160,160.5 158,156 162.5,150 162.5,149 159.5,146.5 159.5,144.5 161,141.5 158.5,139 162,134.5 164,135.5 164.5,135 163,124 164,121 162.5,119 164,114 163,112.5 159.5,113 158.5,112 159,108 157,105 158,98 156,96 155.5,91.5 154.5,91 153,92 150,89.5 151,83 157,78.5 156.5,71.5 152,66.5 152.5,57.5 146.5,50.5 148,43.5 147.5,40.5 150.5,36 151,32 153.5,28.5 153.5,26.5 148.5,23 148,21 144.5,17 141.5,18 137.5,16.5 136,14.5 133,14 132,13 132,10.5 130,9.5 128,3.5 125,0 108.5,0 108.5,2 107,4 104,3.5 100.5,8.5 94.5,11.5 93.5,11.5 92.5,10 92.5,5.5 90,5 88,3 87.5,0 41.5,0 39,2.5 35,2 33.5,3.5 30,3.5 25.5,0 20.5,0 18.5,2 15.5,1.5 13.5,0Z","M0,0 0,30.5 4,34 4,39 2,41 3,44.5 3,51.5 2.5,53 0,55 0,87 3.5,87 6.5,90.5 6.5,92.5 4,95 4,97 6.5,101 6,104 1.5,108 0,108 0,142.5 1.5,143.5 5,149.5 7.5,151.5 10,155.5 10,158.5 8.5,160 7.5,163.5 14,166.5 15,168.5 15,170 14,171 15.5,172.5 15.5,174 13.5,177 15.5,180.5 13,183.5 12,187.5 13,191 6.5,194.5 2,201.5 0,202.5 0,254.5 69.5,254.5 70,248 69,246 72.5,243 74,239.5 78,236 79,233.5 81.5,231.5 87,231.5 88.5,230.5 93.5,230 98,232 103.5,237 108.5,234.5 116,234.5 117.5,233 120.5,233 123.5,237.5 127.5,241 129,241 131,238.5 132,238.5 133.5,240 130,242.5 130,243.5 132,245.5 131.5,250 133.5,252 134,254.5 169.5,254.5 169.5,242 167,241 165.5,239.5 164.5,236.5 161,233.5 160,230.5 160.5,227 156,226.5 154,224.5 154,215.5 156.5,212 157.5,205.5 154.5,202 154,200 156.5,197.5 158.5,197 160.5,194 163.5,192 164.5,188.5 166.5,188.5 168.5,186.5 167,184.5 168,183.5 168,179 166.5,178.5 163,174.5 159.5,167.5 159.5,161.5 157,157 157,155 160,151 160,149 158,147.5 156.5,137.5 157,135.5 161,133 163,130.5 161.5,123.5 159,121.5 161,119 161.5,116 160.5,116 158.5,118 156.5,114.5 157,107 156,104.5 157,99 154.5,94 152,93.5 149,90 149.5,82.5 156,77.5 155,71.5 151,66.5 151.5,58 145,50.5 146.5,45 146.5,39.5 150,34 150,31.5 152.5,27.5 152,26.5 147.5,25 146.5,24 146.5,22 144.5,20.5 142,21 140,19.5 138.5,20 136.5,18.5 134.5,18.5 133,16 130.5,16.5 129.5,15.5 130.5,12.5 128.5,9.5 128,5.5 123.5,0 111,0 109.5,3 107,5 105.5,5 101.5,10.5 97.5,11.5 94.5,13.5 92,13.5 90.5,12 91.5,10 91,6.5 86.5,3 85.5,0 42.5,0 40.5,3 34.5,5 29,4.5 25.5,2 23,2.5 20,4.5 17.5,4.5 13,2 11.5,0Z","M0,0 0,29.5 4,32 5.5,34.5 8.5,37 7.5,39.5 4.5,42 4.5,44 7.5,47.5 7.5,49 5,50.5 4.5,53.5 0,57.5 0,85.5 5,86 9,92.5 9,93.5 6,95.5 9,102.5 3.5,108 3.5,109.5 0,112 0,140 5.5,146 5.5,147.5 10.5,151.5 11,160 10,161 10,163 11,164 14.5,164 16,165.5 16,168.5 18,171 18,172.5 15.5,176 16.5,181 15,182.5 13.5,187 14.5,192 10.5,193.5 8,195.5 4,200.5 3.5,202.5 0,204.5 0,254.5 66,254.5 68.5,251.5 68.5,249.5 67,248 67.5,246 72,241.5 73,239 77.5,235 79.5,231.5 81.5,230.5 85,230.5 87.5,229.5 89,230 93.5,228.5 96.5,229.5 103,235.5 107,233.5 112,232.5 115.5,233 119.5,231 122.5,231.5 123.5,232.5 124,236 127.5,239 134.5,235.5 136,237 133.5,243.5 133.5,247 132.5,249.5 135,252 135.5,254.5 169.5,254.5 169.5,243.5 166,241.5 163.5,237.5 160.5,235.5 158.5,229 156.5,227.5 155,227.5 152,224 153.5,219.5 153,216 156,210 156,206 153.5,205.5 151.5,203.5 151.5,200 156,195 158.5,194.5 160.5,191.5 160.5,189.5 165,185 165.5,181 162.5,179.5 163.5,177 160.5,174 160,170.5 158,169 158,161 156,157.5 156,154 157.5,152 157.5,150 155.5,148 156,141 155,136.5 158,131 161,129 160,124.5 154.5,120.5 155.5,117.5 154.5,114 155.5,110 155.5,104 154,99.5 154.5,96 151.5,95 150,93.5 146.5,87.5 146.5,86.5 148,85.5 148,83.5 149.5,80.5 154,77 153.5,71.5 150,67 150.5,60 144.5,52.5 143.5,47 142,45.5 142.5,43 144.5,41.5 149,34 149,31 150.5,28 136.5,21 132.5,21.5 132,19 130,18.5 127,15 128,11 126.5,5.5 125,4.5 124,5 121,0 119.5,0 118.5,1.5 116.5,2 115,1 112.5,1.5 110,4.5 106,6 104,10 102,12 97,13 91.5,19 89,19 88,17.5 90.5,15 88.5,13 89.5,7.5 86,5 82,1 82,0 43.5,0 41.5,4 38,6 29,6 26,4.5 17.5,6 13,4 9,0Z","M0,0 0,22.5 2.5,24.5 3,29.5 6,32 7.5,34.5 10,36 13,45 11,49 0,60 0,83.5 7,83.5 10.5,92.5 10.5,96.5 9,98 11,101 10,103.5 6,107.5 5,110.5 2.5,113 0,113.5 0,132.5 1.5,134 0.5,137.5 3.5,139.5 4.5,143 12.5,150 12,156.5 16.5,161 20,170.5 19.5,173 17,176.5 17.5,181.5 16,183.5 17,194 15.5,195 12,194 9.5,197 8.5,197 6,200.5 4.5,206 1.5,207 1.5,209.5 0,210.5 0,254.5 63,254.5 64,252.5 64,248.5 65.5,247.5 66,245.5 71,241 72,238.5 76,235 79.5,230 86.5,228.5 90,229 92,227.5 96.5,228 102.5,233 111.5,230.5 116.5,231 118,230 123,229.5 125.5,228 127.5,230.5 127.5,232 126,234 126,235.5 127.5,236.5 131.5,235.5 132,233.5 134,232.5 138,237.5 135.5,242 134.5,249 137.5,250 137,254.5 157.5,254.5 158.5,253.5 159,254.5 169.5,254.5 169.5,246.5 162,238 160,237.5 158.5,236 158,230.5 156.5,229 151.5,227 150,224.5 150,222 152.5,218.5 152,215 154.5,210.5 154.5,208.5 152,208.5 150,206.5 150,197 152,196 151,195 154,191.5 157.5,190.5 162.5,184.5 159.5,184 159.5,180 158,178 157.5,174.5 155,171 157,165.5 157,162 155.5,160.5 154.5,157.5 155,150.5 154,149.5 154.5,148 153.5,144.5 154,134 155.5,132 155,130 157,127 155.5,123.5 151.5,121 153,112 154.5,108.5 154.5,104 152.5,97 149.5,95 147,90.5 144.5,88.5 143.5,85.5 144.5,84 146.5,84 147.5,83 148,80 150,77.5 149.5,73.5 151,72 148.5,67 149.5,63.5 149,60.5 144,54 140.5,45 141,43 147.5,35 148,29 143.5,26 139.5,25.5 136.5,23.5 132.5,24 130,23 128.5,21.5 128.5,20 126,16 125.5,9 120,5.5 114.5,9.5 112,8.5 110,6 107,7 103,12.5 97.5,14 92.5,20 90.5,21.5 89,21.5 84.5,15 84.5,13.5 86.5,12 87,8 83.5,4.5 80.5,3.5 80,0 78.5,0 77.5,4 76.5,5 73.5,3.5 73.5,0 45,0 45,2 43.5,4 44.5,6.5 43.5,7.5 32.5,7.5 30,10.5 27.5,10.5 26.5,8 23,6 15.5,7 9.5,3.5 6.5,0Z","M0,0 0,21 3.5,23 4,26 6,28 8,33 11,35.5 13.5,42.5 15.5,45.5 12.5,51.5 9.5,52.5 8,54 7,57 0,62.5 0,73 2.5,76.5 2.5,80.5 4.5,81.5 8,80.5 9.5,83 9.5,87 12,90.5 11.5,99.5 12.5,101 12.5,102.5 6.5,109.5 5,112.5 5.5,114.5 2,116 1.5,119.5 2.5,126.5 0,128.5 3,132 3.5,134.5 6,137 6.5,143 9.5,141 14,141 17,143 15,146 16.5,150 14,153.5 14,155.5 15,158 19.5,161 21.5,161 20,163.5 21,165.5 25.5,169.5 23,171 18.5,176.5 18.5,182 17.5,184.5 19,191.5 18.5,195.5 14,196.5 11.5,199 8,199.5 7.5,202 8.5,206 7,209 0,213.5 0,223 2.5,226.5 1.5,228.5 2.5,232 0,233.5 0,254.5 13,254.5 15,250.5 17,250.5 20.5,254.5 57,254.5 57.5,252.5 61,251 61.5,249 65,244.5 71,239.5 78,230 80.5,228 89.5,228 93,225.5 96.5,226.5 99.5,229.5 102.5,230.5 104.5,228.5 110,229.5 121,228.5 123,227.5 125.5,224.5 127.5,225 130,224 132,225 132.5,228.5 135.5,230 136.5,233.5 141.5,238.5 141.5,240 139.5,242 137,242.5 139.5,248 140,254.5 142,254.5 143.5,251.5 148,252 148,254.5 149,254.5 149.5,253 151,253 152.5,254.5 156,254.5 156,248.5 159,246.5 161.5,248.5 161.5,254.5 169.5,254.5 168,252 169.5,251 169.5,248 167,247.5 164,244.5 163,241 161,239 157,237 157.5,232 156,230 153,229 150,230 148.5,232.5 145,235 144.5,240.5 143,241 141.5,239.5 143,235 144.5,233.5 144.5,231.5 149,227.5 148,226 148,221.5 150.5,219 151,214 152.5,212.5 152.5,211.5 148.5,207 149,199.5 147.5,198.5 147.5,196.5 150,192 152,191.5 157.5,187 157.5,180.5 156,178.5 156,175.5 152,172.5 152,169.5 149,166 149.5,164 151,163 151,160.5 153.5,157 153,147 151,143.5 152,133.5 153.5,130.5 153.5,128 151.5,127.5 150,126 149.5,117 153.5,108 153.5,104.5 152,99.5 148.5,96.5 148,93.5 143.5,90.5 142.5,83.5 146,82 145,76.5 148,70.5 147,68.5 147.5,60.5 143,54.5 142,50.5 139.5,46.5 140,42.5 146.5,34.5 146.5,30 143,29 142,27.5 138,27 136,25 129,25 128,26 126,26 125,25 126,22.5 124.5,16 125,11 124,9.5 120.5,8 119,8 119,11.5 117,14 113.5,14 108.5,8 104,13 98,15 93,21 89.5,23 88,22.5 82.5,16 80.5,8 78,8.5 78.5,10.5 77.5,11.5 76.5,11.5 71.5,5 71.5,0 48.5,0 48,2 45.5,4 46.5,7 44,11 42.5,11 39,9 33.5,9 32,11 28,12 26.5,11.5 23,7.5 16,8.5 13.5,6.5 9.5,5 5,1.5 4.5,0ZM145,220 144.5,221 141.5,222 138,222 137,221 137.5,219.5 141.5,218 143,219.5ZM19,149.5 21,149.5 24,152.5 24.5,155.5 23.5,156.5 22,155.5 20,152 18.5,152 17.5,151ZM67,22.5 66.5,24.5 65,25.5 59,25 56.5,24 55.5,22.5 59,19 60.5,19 62.5,17.5Z","M140,245 141.5,247 141.5,249 142.5,249.5 146.5,248 148.5,250 152.5,250 148,246 144,247 142.5,244ZM150.5,232.5 147.5,236.5 147.5,239 154,244 159.5,244 161,242.5 159,239.5 157,239.5 156,238.5 155.5,232.5ZM135.5,224.5 135,226 138,229.5 138,232.5 139,233.5 141,233.5 142.5,232 144,228 140.5,229 138.5,227 137.5,224.5ZM109.5,11 107.5,11 105,14 98.5,16 96.5,19.5 91.5,23.5 84.5,24 81.5,22 79.5,17 73,12.5 73.5,10.5 71.5,9 69,4.5 69.5,3 67.5,1.5 64,2 62.5,1 62.5,0 53.5,0 53.5,1 48.5,5.5 46.5,9.5 46.5,12.5 48,14.5 47.5,15 42.5,14 39.5,10.5 36,10.5 34.5,12.5 29,12.5 24,14.5 23,13.5 23.5,10.5 22.5,9.5 20,10.5 15.5,10 12.5,7.5 9.5,7.5 6,3.5 3,2.5 1.5,1 1,1.5 2.5,4.5 2.5,8 1.5,11.5 0,12.5 0,19 2.5,19 5,21 5.5,24 8,27.5 8.5,30.5 12,35.5 18,47.5 15,50 14.5,52 13,53.5 10.5,54 7,59 6,62.5 5,63.5 3.5,63.5 1.5,66.5 1.5,68 3.5,68.5 2.5,72.5 4,75.5 9,78.5 11,81 11.5,87.5 13.5,90 13,99 14.5,101 14,103 7.5,110.5 8,116 4,118.5 3.5,123.5 7,126 7,132.5 9,139 15.5,140 17,139.5 19,141 20,144.5 25,145 25.5,147.5 24,150 26,153 26.5,156.5 25,160 22.5,162.5 22.5,164.5 24.5,166.5 28,166.5 28.5,168 26.5,171.5 20.5,176 19.5,178 19.5,183 20.5,184 20,196.5 15.5,200.5 10,200 9.5,202 10.5,203 10.5,207 9,208.5 8.5,210.5 6,212 4,215 0,216 0,219.5 3,222.5 3,224 4.5,226 4,229 5,231 3.5,233.5 0,235 0,250.5 1,251.5 0,254.5 2,254.5 3,253 6,253 7.5,254.5 10,254.5 12,252 12,249.5 14.5,247 16.5,247 21.5,252 22,254.5 55.5,254.5 57,250.5 61,248 64,243 66.5,242 70.5,238.5 74.5,232 80,226.5 83.5,227 90,226 92,224.5 97,225 100.5,228.5 104,227.5 120.5,227.5 125,223 131,223 133.5,219 132.5,216 133,213 134.5,213 137,216 146.5,216 148.5,215.5 149,211.5 146.5,206.5 147.5,202 144.5,200 144.5,198 147,195 148.5,190 150,188.5 156,186.5 156.5,182.5 153.5,176.5 150,173.5 148.5,171 147,163 149,158.5 152.5,156 151,154 151.5,149 149.5,142 149.5,136 151,133.5 151.5,129 149,127 148.5,116 149.5,113 152,110 152.5,107 151,101 147,97.5 146.5,93.5 144.5,93 142,90.5 141.5,82 143.5,78.5 144,73.5 145,72.5 144.5,67 145.5,65.5 145,64.5 146,60.5 141.5,55 141,51 138.5,47 139,38.5 138,37 139,35 140.5,36 143,36 144.5,35 145,32 143.5,31 141,31 139.5,29 135,30 134.5,27 133.5,26 130.5,26 124.5,29.5 120.5,29.5 119.5,27 121,25.5 122.5,25.5 122,19 116.5,17.5 115.5,16.5 111.5,16 110.5,15 110.5,12.5ZM142.5,204 144.5,207.5 140.5,211.5 138.5,212 137,210.5 137,209 139.5,207.5 141,204ZM79.5,24 81,24 83,25.5 84,28 82.5,30 81,29.5 79,25.5ZM71.5,10 73,12 72.5,16 70,20 70,25.5 72,29.5 71.5,35 69,36.5 66.5,34.5 63.5,27.5 61,26 56,25.5 54,23.5 53.5,20.5 58.5,16 61.5,15 68,16 70,13.5 70,10.5Z","M73,25 74,29 77,29.5 74.5,25ZM74.5,17 73,18.5 73.5,21.5 75.5,22 76,23.5 77,23.5 78,22.5 77,17.5ZM131,27.5 126,30.5 122,30.5 120,31.5 116,30.5 112.5,28 112.5,25 111,20 108.5,19 106,16 102,15.5 99,17 97,23 94,23 91.5,25 87.5,26.5 83.5,32.5 82.5,33 79,31 80,35 77,38 68.5,38 65,35.5 60.5,27.5 55,27 50.5,20 50.5,19 52,18.5 54,15.5 57,13.5 59.5,13.5 62.5,11 66.5,13 68,12.5 68.5,7.5 67.5,5.5 66,4.5 63.5,5 59.5,1 57,3.5 53.5,3 49.5,6.5 48,12 50,14 50,18 48,18 42,15.5 38.5,12 34.5,14 30,14 22.5,16 16.5,12 14,12 11,9.5 8.5,9 5.5,5.5 5,7.5 6,10 3,13.5 3,15 5.5,17 8,17 9,18 8,19.5 8,22 10.5,24 10,29.5 11,32.5 13,35 15.5,41 17.5,42.5 19,46.5 19,49 17.5,50.5 17,52.5 15,54.5 12,55 9,58.5 9,63.5 5.5,67 4,70.5 4,72 7.5,74 12,73.5 14,75.5 12.5,77.5 11,78 12.5,80.5 13,87 15.5,92.5 14,96 15.5,103 9.5,110 10,115.5 8,121.5 9,130.5 11,126 13,127 16,127 17,128 16.5,130 11.5,134.5 11.5,138 16,138 19,139 21.5,142.5 25,142.5 26,143.5 27,147 26.5,151.5 28,155.5 26,159.5 25,164.5 29,165.5 30,166.5 30,168.5 28,173 21.5,177.5 21,181 23,182.5 21,189.5 21.5,196 17,203.5 16.5,206.5 11,209 10.5,213 11.5,214.5 10,215 11,216 11,217.5 5,223 6.5,226 5.5,234 2,235 1,237.5 0,238 0,249 2.5,251.5 9.5,251 10.5,248.5 15,245 19,246 20,248 22.5,249.5 23,254.5 54,254.5 55,251 53,249 53,247 55,245.5 59,246.5 61,243 68.5,239 72,234.5 72.5,230 74,228.5 75.5,228.5 78.5,225.5 83,226 92,223.5 97,223.5 100,226.5 103,227 107.5,226.5 109,225.5 113,226.5 119.5,226.5 123.5,222 126,220.5 130.5,221 131.5,218.5 130.5,213.5 131,211.5 135,211 133.5,207 135,205.5 138,204.5 137.5,202 139.5,200 138,197.5 140,194 144,194.5 146,193 145,190.5 140.5,191.5 139.5,190 142,184 144,182.5 146,182.5 149.5,186.5 154,186.5 155.5,185.5 155.5,182.5 152.5,177.5 146.5,172 146,166 145,164 145,160.5 149,155 148.5,147 149.5,145.5 147.5,139.5 147.5,137 145.5,134.5 145.5,128.5 148,125 147,120.5 147.5,115 151.5,108 150,105 149.5,101.5 145.5,98.5 145,95.5 141,91 141.5,87 140.5,85.5 140.5,81 143,76.5 142,74 143.5,71.5 142.5,65 144.5,62.5 144.5,60.5 139.5,55 139,49.5 137.5,47 138,43 136.5,40.5 134.5,40.5 133,39 133.5,34.5 130.5,32.5Z","M14,13.5 10.5,16 10.5,19.5 13,24.5 11.5,28.5 15,34 14.5,36.5 16,39.5 19.5,43 20.5,49 16.5,56.5 12.5,56.5 10.5,59 10.5,62 11.5,64 7.5,67 5.5,70.5 6.5,72 14,71 15.5,72.5 16.5,76 14.5,83 14.5,86 17.5,91.5 15,97 16.5,100.5 16.5,103.5 11.5,108 10.5,110 10.5,112 12,115 10.5,119 15.5,119 19,120 22.5,124 21.5,128 18,130.5 17.5,132.5 15,134 14.5,136 20,137 22.5,140.5 26.5,141.5 27.5,142.5 27.5,151 29,153.5 27.5,163.5 30.5,165.5 31,170 29,174 25,176 23,178 24.5,182 24.5,184.5 23,186 22,190 22.5,196 18.5,205 18.5,207.5 14.5,210.5 16.5,214.5 15,217.5 11.5,219 8.5,222.5 8.5,228 7,231.5 7,234.5 6,236 3,237 2.5,242.5 3.5,245 2,248 4.5,250 11,247 13,244.5 15.5,243.5 20.5,244.5 23,247 24.5,247 25.5,248 24.5,250.5 25,254.5 51,254.5 52.5,252 51.5,249 52.5,245.5 56.5,243 57,240.5 59,238.5 61,238.5 63,240 65.5,238 68.5,237.5 70.5,234.5 71,229.5 77,224.5 86,224.5 89.5,223 98,222 100,223.5 103,223.5 104.5,224.5 113.5,223.5 118,225 119,223 117.5,220.5 119,218.5 126,219 128,217 129.5,213 129,210 132,205 135.5,202 134.5,197.5 137,194.5 138.5,185 143,181.5 146.5,181.5 151.5,185.5 154.5,185 154.5,183 152,181 150.5,177.5 146.5,174 144.5,171 143,164.5 143,161.5 147.5,154.5 146.5,138 144,134 143.5,129 146.5,125 146.5,123 145.5,122 146,115 150,108.5 148.5,103 147.5,102 143,101.5 140.5,99.5 141.5,95 140,91.5 140.5,87 139.5,85.5 139.5,81 141.5,78 141.5,75 140.5,73 141.5,70.5 141,65 143,62.5 143,60.5 138.5,57 137.5,49 136.5,48 136.5,43 132,39.5 132,37 129.5,34 125.5,31.5 122.5,31.5 120.5,33 117.5,33 114,31 110.5,27 109.5,21.5 105,17.5 101.5,17 100,18.5 99.5,23.5 98,26 89.5,28.5 87.5,31 87.5,34.5 86,36 81,37.5 78.5,39.5 75,40 69.5,39 65,39.5 64,38.5 64.5,37 62.5,35 62,32 59,29 56.5,29 53,27.5 51.5,25 51.5,23 49,20.5 46.5,19 41,18 39.5,15.5 37.5,14.5 22,17 16.5,13.5ZM61,6 56,6 53.5,10 50.5,11 52,13.5 54,13.5 56,11 59.5,11.5 61,10Z","M103,19 102,19 101.5,21 103.5,24 105.5,24.5 105,26.5 97.5,27.5 93,29.5 89,33.5 88.5,35.5 87,37 76,42.5 74,41 63,41 61.5,39.5 61,34.5 54.5,32.5 50,26 49.5,23.5 47,23 45,20.5 38,19 34.5,16.5 28,16.5 26.5,17.5 22,18 18.5,15.5 14,15 12,17.5 15,27.5 18,32.5 16,36.5 21.5,44.5 23.5,53 17.5,58.5 15,58 14,59 14,60 18.5,65 17.5,68 17.5,72.5 19,74 18.5,77.5 19.5,82 22,84.5 20,86 18.5,84.5 16,85 17,88 19,90.5 19,93.5 16.5,96 16.5,98.5 18.5,103 17.5,105 12,109.5 11.5,111.5 13,114 13.5,117.5 17,117.5 18,118.5 19.5,118.5 24,123 24.5,126.5 23.5,130.5 20,132 22.5,134.5 22.5,138.5 25,140 30.5,141 31.5,142 31.5,144 29.5,145 31.5,148.5 29,149.5 29,151.5 30.5,157 30,162 31.5,164.5 32.5,169.5 30,174.5 25,178 25.5,187.5 23,191 23,198 20,206.5 21.5,209.5 21,214 20,215 18,215 11,223 8,236 5,239 5.5,245 6.5,246 9.5,246 15,242 18,243 22,243 26.5,246.5 27,252 30.5,251.5 33,254.5 47,254.5 48,251.5 50.5,250 50.5,246.5 51.5,244.5 55.5,241 56,239.5 61,236.5 63,237 64.5,235.5 68,235.5 69.5,233 70.5,228.5 76.5,222.5 79.5,223.5 86,223.5 89,221.5 93.5,221.5 94.5,220.5 96,220.5 100,217 101.5,217.5 101.5,221 103,222 107,222 108,221 114.5,222 115.5,221 114.5,215 115.5,214 124.5,217 128,212.5 128,209 133.5,201 133,196 136.5,190 137.5,182.5 139,180.5 142,181 144,179.5 144,177 145.5,175.5 145.5,174 142,169.5 141,167 141,163 146.5,154.5 146.5,147 144.5,143 145,137.5 142.5,134 141.5,129 144,125.5 144.5,115.5 147,111.5 148,108 146.5,105 145.5,105 145,106 140.5,106 139.5,105 139,97 138,95.5 139,91.5 138.5,81.5 140.5,77.5 139.5,71 140.5,69.5 139.5,64 141,61 137.5,58 136.5,51.5 135,48.5 135.5,44 132,41 131,38 124.5,32.5 122.5,33 120.5,35 114.5,33 110,29 108,26 108,22ZM25,136 26.5,132.5 28,132.5 29,133.5 29,135 28,136ZM28.5,52 30.5,54 30,57 24.5,61.5 22,62 20.5,60.5 21.5,58.5 25.5,56.5 26.5,55 26,53.5Z","M15.5,16 13.5,17.5 13.5,19.5 15,23.5 17,25.5 19,32.5 19,39 22.5,43.5 25,50 28.5,51 32,53.5 32,58 25.5,63 20,63.5 19,68.5 21.5,72 24.5,72.5 21.5,76 21,78.5 22,80.5 24,80.5 26,82 26,85.5 25,86.5 21,87.5 21,94 18,96.5 20.5,103 19.5,105.5 13.5,111 15,112.5 14.5,115.5 19.5,117 26.5,124.5 28,128 28,130.5 30,130 31,131 29.5,139 34,141.5 35.5,143.5 35.5,145.5 34.5,147 34.5,149.5 31,152.5 32,157 34,157 35,158 34,161.5 32.5,163 33.5,170 31,175 29,177 28.5,180 26.5,183.5 26.5,189 24,193 24.5,197.5 22.5,202 22,206 23,209 25,210 26.5,213 26.5,218.5 25.5,219.5 24,218 17,218 13.5,222.5 15.5,232 14.5,233 12,231.5 11,232 9.5,235 9,239 7,240.5 7,242.5 8,244 9,244 15,239.5 19,240.5 21,239 23,239 24,240 24,243 27.5,245.5 29,249.5 36.5,252.5 37,254.5 43,254.5 45.5,250 49,248.5 49,245.5 50,243.5 53.5,241 54,239 56.5,236.5 59,236 59,233.5 60,232.5 62.5,234 67,233.5 68.5,231.5 68.5,229.5 70.5,225.5 72,224 74,223.5 75.5,221.5 77,221 79.5,222.5 85.5,222.5 88,220 91,220 95.5,218.5 98,213.5 102.5,213 105.5,216.5 106,218.5 108.5,218.5 112,217 113.5,212.5 117,213 119,211.5 120.5,212.5 120.5,213.5 125.5,213 126.5,211 126,209 132,201.5 132,197 130.5,193 133,192 135.5,188.5 135.5,181 139.5,177.5 139,173.5 140.5,171 139.5,168 139.5,163.5 145.5,154.5 145,147 142.5,144.5 143.5,137 141.5,134 140.5,130.5 142,122 143.5,118.5 143.5,114 145,111 142,110.5 138,105.5 138,101 136.5,98 136.5,94.5 138,89 135.5,86.5 135.5,85 139,77.5 138,73 139,68 137.5,64.5 135.5,64.5 134.5,63.5 134.5,61 136.5,58.5 136,53 134,50 134,44 130.5,40.5 130.5,39 124.5,34.5 123,34.5 121,37 114,34.5 108,28.5 103,28 93.5,31 88,38 85,38.5 82.5,41 80.5,41.5 76.5,44.5 74,43 72,43.5 72,44.5 74,46.5 73,48 72,48 68.5,45 67.5,43 62,44 59.5,41 59,36 54,34.5 52,32.5 50.5,28 49,26.5 47.5,26.5 44,22 40,22 34,18 31.5,18.5 28.5,17.5 22,19.5 19.5,17Z","M21.5,64.5 21,67 22,68.5 23,68.5 24.5,67 24.5,65.5ZM16,17.5 15,18.5 15.5,21.5 19,24.5 20,27.5 20,38 23,42 25,48 31,51 33.5,54 34,60.5 33,61.5 29.5,61.5 29,63.5 32,67.5 33.5,67 34.5,68.5 33,69 33,73 28,80 27.5,87 22.5,90 22.5,95 20.5,98.5 21,101.5 23.5,105 26.5,107 30.5,106.5 32.5,109 30.5,112 32,115.5 28.5,118.5 26.5,116.5 25,112 22,112.5 21,111.5 20,112.5 20,115 24,120 28.5,120.5 29,127 33,131.5 32,137 33,138.5 35,138.5 36,139.5 36,141.5 37.5,144 37.5,148 36,151.5 33.5,154 36,156 37.5,161 36,161.5 34,164 34,168.5 35,170.5 33,174.5 30.5,177 30.5,180 28,182.5 27.5,189.5 25,193 25.5,199 24.5,200.5 25,205 24,207 28,209 28,214 29.5,219 25.5,221.5 20.5,219 17,220 15.5,223.5 16.5,225.5 16.5,230 18,232 18,235.5 15,237.5 18.5,238 20.5,237 23.5,237 26,239.5 25.5,243 27.5,243.5 30,247.5 37,250.5 39.5,253 40.5,253 47,246.5 48.5,240 59.5,231 61.5,231 63,232.5 65.5,232.5 67,231 67,228 68.5,227 69,224.5 71,222.5 73.5,222 75.5,220 79.5,221.5 85,221.5 86,221 87,218.5 90,218.5 93.5,215.5 93.5,212.5 95,211 108,212 109.5,210.5 116,211 117.5,209.5 119.5,209 123.5,209.5 124,207.5 130.5,202 131,197.5 129.5,195.5 129.5,192.5 133,189 134.5,186 132.5,180 135,178.5 137.5,175 139,162 144.5,154 144.5,150.5 143.5,148 140.5,145.5 142,137 139.5,131 140,125.5 142.5,116 139.5,112.5 139.5,110 136.5,105.5 136.5,101 134.5,95.5 134.5,93 136.5,91.5 136.5,90 135.5,89 133.5,91 132,89.5 134.5,83 137,80 137.5,68 133.5,64.5 133,61 135.5,56 135,53.5 133,50.5 132.5,45.5 129.5,42 129,39 125,37 119.5,39 115.5,36.5 113,36 107,29.5 104,29 94.5,32.5 91.5,35.5 90,38.5 86.5,39 82.5,42.5 79,44 73,50 69.5,48.5 66.5,45.5 65.5,45.5 65,47 63,48.5 60,48.5 58.5,46.5 58,41 56,37 49.5,31.5 48.5,28.5 46.5,29.5 43,24.5 39.5,24 34,19.5 25,20 22,21.5 19,18Z","M25,21.5 21.5,24 21.5,36.5 23,38.5 26,47 34.5,52.5 35,59 36.5,60.5 35.5,63.5 37,67 43,71 43,73 39,75.5 35.5,76.5 34.5,78.5 32,79 32,80.5 34,83 30.5,85 27,89.5 24.5,90.5 24.5,96.5 23,98 22.5,101 26.5,105 27.5,105 28.5,103 24.5,101 24,99.5 25,98 27.5,99 29.5,98.5 32,101 33.5,101 36.5,103 35.5,108 34,110 34.5,116 33.5,119.5 31,121 30,125.5 33.5,129.5 35,133 33.5,136.5 36.5,137 39.5,142 38.5,147 40,150.5 39.5,153 38,155 39.5,162 35.5,165 36.5,172 35.5,174.5 32,177.5 32,180.5 29,183.5 28.5,190 26,193 27,198.5 25.5,200.5 25.5,202.5 26.5,205.5 30,210 30,215 31.5,219.5 26,222.5 22,221 19,221 18,223.5 18,230 19.5,231.5 20,234.5 25,236.5 27,238.5 27.5,241 32.5,246 36.5,246 41.5,249.5 45.5,246 45.5,240 46.5,237.5 48.5,235.5 52.5,234.5 55.5,231 63,228.5 63,226.5 69.5,221 73.5,220.5 75,219 79.5,220.5 84,220.5 86,217.5 89,217 92,215 92,211.5 93.5,210 98.5,210 101,209 105.5,209.5 103,207 103.5,205 105.5,203.5 110,204 113.5,208 117,207.5 119,206 121.5,206 123.5,204.5 126,204.5 129.5,202 129.5,199 128,196.5 128.5,188.5 132,184 131,181 131.5,179.5 135,176.5 136,174.5 138,165.5 138,162 140,158 143,154.5 143.5,151 142,148.5 139,146 139,144.5 137.5,142.5 138,138 139.5,136.5 138.5,133 138.5,125.5 140,122 140.5,116.5 138,114 138,111 135.5,107.5 135.5,104.5 134,102 134.5,98.5 129.5,88.5 129.5,86 133,83.5 133.5,81.5 135.5,79.5 136,75.5 135.5,71 132.5,66 132,60.5 134,57 134,55.5 131.5,53.5 131.5,47 129,44.5 127.5,41 124,40 119,40.5 115,39.5 112,38 110.5,35 105.5,30.5 103,30.5 99.5,33 97,32.5 94,35 92.5,39 91,40.5 87,40.5 71,52.5 66,49 61.5,50.5 58.5,49.5 57.5,48.5 56,41.5 51.5,35 47,31 43,29.5 39.5,29.5 38.5,28 38.5,25.5 36.5,23 34,21.5 31,22.5Z","M24.5,23.5 23.5,31.5 25.5,42 27.5,46 29.5,48 36,51.5 35.5,57 38,61 38,65 41,68.5 43,68.5 44.5,70 44,74 37.5,79.5 36,82 36,84.5 33.5,85.5 31,88.5 26.5,91.5 26,94 33,99 39,101.5 39,105 38,106.5 38.5,108.5 39,106.5 41.5,104 42.5,104 46,108 46,109.5 40,114.5 38.5,118.5 34.5,121.5 32,122 31.5,124.5 36.5,131.5 36.5,133.5 39,136 39.5,139.5 42,142.5 40,146.5 41,148.5 47.5,156 46,159 42.5,159.5 41,161 40.5,165 37,165.5 38,169 37,176 35,178.5 33.5,179 32.5,182 30,185 30,191 29,192 30,195.5 27,200.5 27,203.5 31.5,210 31.5,213.5 34,219 31.5,222 24.5,224 22.5,227 20,227.5 19.5,229.5 22,232 22,233.5 26,235.5 29,239.5 31.5,240.5 34.5,243.5 40.5,246.5 42.5,246.5 44,245.5 43,239 46.5,234.5 46.5,233 47.5,232 51,232.5 53.5,229.5 55.5,229.5 61,226.5 66,222 69,218 76,217 80,219.5 83,219 86,216 88.5,216 90.5,214.5 91,211 93,209 100.5,207.5 102.5,204 105,202 111,202.5 113.5,205 117.5,205 122.5,203 127,202.5 128,201.5 128,200 126,198.5 126,195 127,193 126,187.5 129.5,184 131,178.5 135,173.5 137,166 137.5,160 142,151.5 137,146 137,141.5 134.5,135 137.5,130.5 137.5,123.5 139,119 136,116 136.5,112 134.5,108.5 134,104.5 130.5,102 130.5,100 131.5,99 130.5,93 128.5,90.5 128,87.5 126.5,86.5 126.5,85.5 128.5,83.5 132,82.5 133,79.5 134.5,78 134,70.5 130.5,63.5 130.5,61 132.5,56 130,54 130,48.5 126.5,42.5 123.5,41 117,41.5 111.5,39.5 108.5,34.5 104.5,32 103,32 100,36 97.5,37 95.5,36.5 93,40.5 84.5,43 72.5,54 70,54.5 68,52.5 65,51.5 60,52 58,50.5 56,47.5 56,44.5 54,40.5 48.5,33.5 42.5,31 37.5,31 36,29.5 36,26.5 34.5,24.5 30.5,25 27.5,23.5Z","M106,34.5 103.5,34.5 101.5,37 97,38.5 93,42 85,43.5 76,51.5 73,55.5 67.5,58 63.5,53.5 59.5,53 55.5,49 53,40.5 50,38.5 49.5,36.5 48,35 41.5,34 40.5,33 36,32 34,30 30.5,29 28,25.5 26.5,26 25.5,31.5 28.5,35.5 27,38.5 27,41 28.5,43 28.5,44.5 30.5,47 35,48.5 37,50.5 38,54 37,57 41,63 40.5,66 41.5,67 44,67 45.5,68 45.5,73 44.5,76 40.5,79 39,83.5 34,88 35.5,91 33.5,92 32,90.5 30.5,90.5 28.5,93 32.5,95.5 34,97.5 40,99.5 48.5,108 47.5,110 42,114.5 43,117.5 41,120.5 41.5,123.5 45,125 43,129 46,133.5 45,136 42,137 41,138.5 43.5,142.5 43.5,144.5 42,146 42,147.5 46.5,150.5 48.5,156.5 47,159.5 44,161 43,162.5 42.5,165.5 40.5,167 40.5,169.5 37,178.5 31.5,185 31,189.5 34.5,192.5 35,194 32.5,198 32.5,201 31.5,201.5 30,200 29,201.5 29,204.5 33.5,210.5 33.5,214.5 35.5,217.5 35.5,223 36.5,225 30.5,227.5 26,225 23,229 23.5,232 26,233.5 30,238 32.5,238.5 35.5,242 40.5,241.5 40.5,240 39,238.5 39.5,234 43,233 45.5,230 48.5,231 51,230 53,219.5 55,220.5 54.5,222.5 58,222.5 59.5,221.5 63,222.5 64,222 65.5,218.5 66.5,218.5 69,216 75,214.5 81,218 85,215 87.5,215 92,208.5 98.5,207 104.5,201 110,201 115.5,203 119,200.5 120.5,201.5 123,200.5 124.5,196.5 124.5,188 125.5,186 128,184 129,180.5 136,167 136.5,158 139,154 139,152.5 137.5,151.5 137.5,149.5 135.5,146 136,142 133.5,137.5 133.5,134 136,130.5 136.5,126 136,121 134.5,119 135,112 127.5,97.5 129,95 129,93 127.5,90.5 123,87 124.5,84.5 124.5,81 127.5,79 129.5,81 131,81 131.5,78.5 133,77 133,72 129.5,65 129.5,60.5 130.5,57 127,49.5 125.5,43 123.5,42 117.5,43 112,41ZM43,216.5 45.5,216 47,217.5 47,219.5 44,220.5 43,219.5Z","M42,227.5 35,227.5 33,228.5 30.5,231 31,234.5 33,235 37,234 42,231.5ZM28.5,29.5 27.5,31.5 30,36 29.5,41 30.5,42 30.5,44 33,46.5 36,47.5 38.5,52 42,55 43,57 41.5,58.5 42.5,63 47.5,67.5 46,77 41,80.5 40,84.5 36.5,87.5 37,91.5 36,93 36,96 46.5,101 47.5,102 48,105 51,107 50.5,109 44.5,115 43.5,120 46.5,124.5 45,129.5 47.5,132.5 47.5,135.5 45,139 45,140.5 48.5,146 49.5,157 48,160.5 45,162.5 44.5,167.5 41,171.5 37,182 33,186 33,189.5 36,192 36,195.5 34,203.5 32,205.5 35,210 39.5,211.5 37,214 36.5,216 38.5,218.5 40,219 41.5,215.5 44,214 47.5,215.5 49.5,218.5 57,217.5 60,219.5 61.5,219.5 66.5,214.5 70.5,214 73.5,211.5 74.5,211.5 77.5,214.5 81,214.5 82.5,213.5 85.5,214 89,210.5 90.5,207.5 94.5,206 98,206 103,200.5 115,200.5 121,197.5 123,193.5 123,187.5 127.5,182 135,167 135.5,156 134,150 134.5,142 132,137.5 132,135 133,131.5 135,129.5 135.5,124.5 133,121 133,118 131,116 131,114.5 132.5,113.5 133,110 130,105 125.5,100 126,96 127.5,93.5 126,91 121.5,88 122,82 124,78.5 126.5,77 129.5,77 132,74 132,72.5 130,70 130,67.5 128.5,66 128.5,61 129.5,57.5 126,51.5 125,44.5 124,43.5 114.5,43.5 109,40.5 107.5,38 104,38 98,39.5 96.5,41 96,43 90.5,43 85,44.5 77.5,52 74.5,56.5 70,59.5 67.5,59.5 65,58.5 62.5,55 59,54 55,50.5 52,42 49,42.5 40,34 34.5,33 32.5,31ZM66,209 67,209 69,211.5 68,213.5 67,213.5 64.5,211ZM51,57.5 52,59 52,61.5 53.5,63.5 53.5,66 52.5,67 50.5,67 46.5,64.5 46.5,60.5Z","M38.5,230.5 36,229 32.5,232 35.5,233 38.5,231.5ZM31,32.5 31,36 33,40 34,40 35,38.5 37,38.5 39,40 39,41 37,43 35,43 35,45 40,49.5 42.5,49 51,52.5 54,56.5 55.5,62.5 54.5,66.5 48,71.5 46.5,78 42,81 41,85 38,88 38,95.5 44.5,99 48.5,100 53,104 53,106 48.5,114.5 45.5,116.5 45.5,119.5 48.5,126 47.5,129.5 49.5,134 49.5,137.5 51.5,143.5 51.5,147 50.5,149 51,160.5 47,163.5 46,168.5 41.5,173.5 41,177 38.5,180 38.5,182.5 35,186.5 35,188.5 38,193.5 36,202 36.5,207.5 40.5,208.5 42.5,213 45.5,213 50,215.5 54,215 57,213.5 59.5,218 61.5,217.5 63.5,215.5 63.5,214 61.5,212.5 61.5,210.5 66.5,205.5 69,205.5 72,207 78,213 85,212.5 87.5,210 89,207 94,204.5 97.5,204.5 103.5,199.5 108,198.5 114.5,198.5 120.5,196 121.5,194 121.5,187 126.5,181.5 134,166.5 134.5,160 132,148.5 133,143.5 132.5,142 131,142 129.5,140 132,133 132,130.5 134,128.5 134,124 129,117 129,115 131.5,112 131.5,110.5 129.5,106.5 124.5,101 125,96 120.5,89 121.5,80 125.5,74.5 127.5,75.5 129,74.5 129,73 127.5,72 128,67.5 127,66 128,56.5 125.5,53 122,45 114,45 107.5,41 101,40.5 99.5,42 99,44 96.5,46 93.5,44.5 85.5,45 81,49.5 78.5,54.5 74,59 74,60.5 70,62 67.5,60.5 63,60 62,59 62,57 55,52.5 53,50.5 52.5,47.5 45,40.5 41.5,39 39,35 36.5,35ZM73.5,204.5 75.5,205.5 75.5,207 74,208.5 72.5,206.5Z","M104.5,41.5 103,41.5 100,45.5 96,47.5 92.5,46 91.5,46.5 89.5,45.5 86,45.5 81.5,50 80,56 75.5,59.5 75.5,61.5 74.5,62.5 69,63 67,61.5 64,61.5 61.5,63.5 60.5,61.5 58.5,61.5 58,63.5 55,67.5 49,73 47.5,78.5 42.5,82 42,85 39,88 39,93 40,95 45,98 47.5,97.5 54.5,102 53.5,108.5 51,111.5 50.5,115 49,117 47,117.5 47,119.5 49,119.5 50,121 49,131 50.5,134 50.5,137.5 53.5,144.5 52,148.5 52.5,160.5 49.5,166 47.5,167.5 47,169.5 43.5,173.5 43,177 40.5,179.5 39.5,184 36.5,188.5 39,193 38.5,197 39,201 40,202.5 39.5,205.5 45,207.5 44,211.5 48,212.5 48.5,212 50.5,214 53,212 57,211.5 59,208.5 63.5,206 63,201.5 64,200 71,200 72.5,202.5 75.5,202.5 78.5,205.5 78,211 81.5,211.5 85,211 88.5,206 93.5,203.5 96.5,203.5 103,199 107.5,197.5 113,197.5 119,195.5 120.5,193 120.5,185 123.5,184 127.5,178.5 133,164.5 133,157.5 132,156 131,145 128.5,141 128.5,138.5 131,133.5 131,129.5 132.5,128.5 132.5,124.5 128,117 130,110.5 128.5,107 124,102 124,96 118.5,90.5 119.5,88.5 120,81 123.5,74.5 126,72 125.5,66 127,61.5 127,56.5 122,49.5 119.5,49 118,46.5 113,46.5 109.5,43.5 107.5,43.5ZM39,44.5 39.5,46 49.5,49 49.5,48 46.5,46 45,42.5 43,41.5 41.5,41.5Z","M104,42.5 102.5,44.5 102.5,46 99.5,49 86,46.5 83,49 81.5,52.5 81,57 78,59.5 76,63.5 68.5,64 66.5,62.5 65,62.5 60.5,68.5 56,68.5 52.5,70.5 48.5,76 48,81.5 44.5,82 43,85.5 40,88.5 40.5,93.5 43,96 45.5,96.5 48,95.5 56,102 54.5,109 51.5,113.5 51.5,116.5 50.5,118 51.5,126 50,128.5 50,131.5 52,133.5 52,138.5 55,146 53.5,151 54,159.5 51.5,164.5 51.5,167 48,170 41,182.5 41.5,185 43,186.5 42,187.5 41,186 40,186 38,189 39.5,191 40,194.5 41.5,197 41,199.5 43,203.5 46.5,204 48.5,206.5 52.5,208 54,209.5 56.5,209.5 61.5,205.5 61.5,199.5 64,197 70.5,198.5 73,201 75.5,201 78.5,202.5 81,205.5 81.5,207.5 84,208 85.5,206 89,205 93,202.5 97.5,202 100,199.5 105.5,197 112,196.5 118.5,194 119.5,191 119.5,188 118.5,186 119,184 120,183 122.5,183 127.5,177 129,167 132,163.5 130.5,158.5 130.5,149.5 127,140 130,133 129.5,130 130.5,127.5 130.5,124 127,117.5 128.5,109.5 123.5,103 122.5,95.5 120.5,94.5 117.5,91 119,85 119,81 124,71.5 124,67 126,59.5 125,58 125,55.5 123,52 117.5,51 114.5,48 110.5,48 108.5,45.5 106,44.5Z","M114,49.5 111.5,50 107,48.5 105.5,46.5 103.5,47.5 101,51 98,51 96,49.5 92.5,49.5 87.5,47.5 85.5,48 83,50.5 82,55.5 82.5,58 79.5,61 78,64.5 68.5,65 65.5,63.5 61,70 57,70 53,72 50,75 49.5,79 50.5,80 50.5,82 49,84 48.5,86.5 41.5,88 42,93 44.5,95.5 49.5,94 57,101.5 55.5,111.5 52.5,114.5 52,120.5 53,126 51,128.5 51,131 54,134 53.5,137 55.5,144 57,146 57,149 55,152 55.5,158.5 52.5,165.5 52.5,168 49.5,170 48.5,173 45,177.5 44,183 45.5,187.5 41,191.5 43,199.5 49,205.5 52,206.5 54,206 55.5,207 58.5,206.5 60,205 61,197.5 64,196 72,197.5 74,199.5 77.5,200.5 82,204 89.5,203.5 92,201.5 97.5,201 99,199 104.5,196 109,196 112,195 114,193 117,193 118.5,190 117,186 118,183 124.5,179 127,176 127.5,169 126.5,166 127,164 129.5,163.5 130,162.5 130,155 129,153.5 129,149.5 127,148 126.5,138 128.5,134.5 129,127 127.5,122 124.5,119.5 127,112 127,109 125.5,106 123,103.5 122,96.5 116.5,91.5 118,87 118,81 121.5,74.5 121.5,71 124,65 125,60 122.5,58 121.5,55.5 119.5,53.5 116.5,52Z","M112.5,51 108,50.5 104.5,53.5 101.5,53.5 100,52.5 95.5,53.5 90.5,49.5 87,50.5 85,50 84,51 83,56 84,58 82.5,61 77.5,66.5 74.5,65.5 66,65.5 62.5,70.5 63.5,74 62,75.5 57,72.5 54.5,73.5 53.5,75.5 51.5,75.5 50.5,76.5 50.5,78 52,80 50.5,84 50.5,88 49,89.5 47,89.5 47,91 52,93.5 57,100 58.5,103.5 56.5,113 54,115 55.5,119 53.5,120.5 54,126.5 52,130 53,131.5 57.5,134 56.5,135.5 56,140 58.5,145.5 58.5,148.5 56,154 56.5,158.5 54,163.5 53.5,168 50,171.5 46,177.5 46,182 49,185.5 49,186.5 45,191 43.5,194 43.5,197 44.5,199.5 49.5,204.5 58.5,204.5 60,196.5 61,195.5 70,195 82,202.5 84.5,202.5 86.5,201 90.5,201.5 91.5,200.5 97,200 103,194.5 106.5,195.5 109,195 113.5,191.5 116,191 117,189 115.5,187 115.5,185.5 117,182.5 122,178.5 124,178 126,175.5 126.5,172 124.5,166.5 125,164 128.5,161 128.5,155.5 125,150 125,147 126,144 125.5,139 128,128 123.5,120.5 123.5,117 125,114.5 125.5,110 124.5,106 122,103 121,97 116,92 116,89 117,87.5 117,81 120,74 123,62 118.5,62.5 117.5,61.5 120,57 116,53Z","M111,52 109,51.5 101,57 98,55 95,54.5 90,51 85.5,52 84.5,54.5 85,59 84,61.5 79,67 77,68 74.5,66.5 66.5,67 64,71.5 69,76 69,78 66.5,81 65,80.5 63.5,82 61.5,82 58,78.5 56,81 54,80 51.5,84.5 54,88 54,89 52.5,90 52.5,91.5 54,93 56,92.5 57.5,89 58.5,89 60.5,91 56.5,94.5 56.5,98 58,100 59.5,105.5 56.5,115.5 57,120 55.5,121.5 56.5,126 54,129 54,130.5 57.5,130.5 59.5,132 58,138.5 59.5,142 59.5,148 60.5,150.5 57.5,154 57.5,158.5 55,163 54.5,167.5 47,177.5 47,181 51,184 51,187 50,189.5 46.5,192 46,194 44.5,195.5 44.5,197 47.5,200 48,202 51,203.5 57,202 59,195 60,194 63,193.5 65,194.5 73,194.5 78,199 83,201.5 85,201 86.5,199.5 95.5,199 102.5,193.5 106,194.5 109,194 111,192.5 113,186.5 115,184.5 116,182 119.5,179.5 125,173.5 125,171.5 123.5,169 124,163.5 126.5,161 127,156 124,150.5 124,147.5 125,143.5 125,134 127,128.5 122.5,122.5 122,117.5 123.5,115 123,105.5 121.5,103.5 121,100 116.5,94.5 115,91 116.5,86.5 116.5,78 118.5,75 121,63.5 118.5,64 116,61.5 116.5,57.5 115.5,55Z","M111,53.5 108,54 101.5,58.5 100,58.5 92,53.5 87.5,53.5 86,56 86.5,58.5 84,64.5 84,66 86,66.5 86.5,68.5 84,71 82,71 80.5,68.5 77.5,69 73.5,67 70.5,68 69.5,69 69.5,70.5 72.5,78 72.5,80.5 68.5,84 66,83.5 65.5,85.5 67,87 67,88.5 65.5,89.5 63.5,88.5 62.5,91.5 58,95 57.5,96.5 58.5,100.5 60.5,104.5 59.5,107.5 60,112 58,118 60.5,124.5 62.5,126 61,129 60.5,135.5 62,137 62.5,141 61,143.5 60.5,146.5 61.5,151.5 58.5,155 58,159.5 56,163 54.5,169 50,174 48,178 48.5,180.5 51,182 54,187.5 51.5,191.5 46.5,194.5 46,197 49.5,201 51.5,202 55.5,201.5 56.5,200.5 57,196.5 55.5,194 57,192 59,192 61.5,190 66,193.5 72.5,192.5 81,199.5 83.5,199.5 87.5,197.5 94,198 103,192.5 107,193.5 109.5,191.5 110.5,187.5 114,184 115,181 119,178.5 123,173 123,172 121,171 121,169.5 122.5,167.5 122.5,164 125.5,159.5 125.5,156 123,151 124,143.5 123,135.5 124.5,133 125,128 122,124.5 121.5,119.5 120.5,117.5 122.5,112.5 122,106 120,100.5 116.5,97 114.5,91.5 115.5,87 115,76 118,73.5 119,66.5 116.5,64.5 114.5,60.5 115,57.5 114,55.5Z","M51,195.5 49.5,198.5 52,200.5 54.5,200.5 55.5,199.5 54.5,196.5 52.5,195ZM112,57 110,58 110,60.5 107,59 103.5,60.5 96.5,58.5 93,55 91.5,55 90,56.5 88.5,56.5 86,62 86,63.5 88.5,67 88.5,69 86,71.5 82,73 74.5,68.5 71.5,69 71,71 74,76.5 73,83.5 71,84 69,86 70.5,89 70.5,91 67,94 61.5,94 59,96 59.5,101 61,103 61.5,112 61,115 59.5,117.5 64,123 64,128.5 62.5,130 61.5,133 63.5,137.5 63.5,141.5 62,143.5 62.5,151.5 59,156 59,159.5 56,167.5 51.5,173 50.5,177 53,179 53,181.5 55,181.5 56,182.5 55,185.5 57.5,188 61,188 66.5,191.5 69,192 72.5,191 76,193 80.5,197.5 83,197.5 88,195.5 94.5,196 95.5,193.5 99,193.5 103,191.5 107.5,191.5 109,189.5 109.5,187 113,183.5 114.5,179.5 119,176.5 116.5,174 118,170.5 120,168.5 121.5,163.5 124,159 124,156 122,150.5 123,145 122.5,140 121.5,138.5 121.5,134 123.5,132 124,129 120.5,124.5 121,122 119.5,117.5 121.5,108 119.5,102 115,96.5 114,92 115,80.5 113,76 114.5,73.5 116.5,72.5 118,68 115,65.5 115,63.5 112.5,60Z","M93,57 90,58.5 87.5,61 87,62.5 89.5,65.5 90,70 85,74.5 82.5,75 80.5,73.5 78.5,73.5 76.5,72.5 75.5,70 74.5,69.5 73,70.5 73.5,73 75,74 75,80 77.5,81.5 76.5,85.5 74.5,88 72.5,88.5 71.5,92 69.5,94.5 67.5,95.5 62,95 60,96.5 62.5,110 62,116.5 63.5,120 65.5,122 65,129 63,131 63,134.5 64.5,137.5 64.5,141 63,143.5 63.5,151.5 60,156 59.5,161 55.5,170 52,174 52.5,176 57.5,181.5 57.5,186 62.5,187 67.5,190.5 75.5,190.5 79,193.5 81,193.5 87,190.5 91.5,193.5 99.5,191 105.5,190.5 112,183 113,178 115,176.5 114.5,174 119,167.5 120.5,164 120.5,161.5 123,157.5 121.5,152.5 122,145 120,137 120,134 122.5,131.5 122.5,128.5 119.5,124.5 120,121.5 118.5,117 120.5,107 118.5,102.5 114,98 113,86 114,80.5 111.5,76.5 112.5,72 111,71 108.5,71 109.5,69 107,64.5 104,63.5 101,61 96,60Z","M92.5,59 90,60.5 90,61.5 92.5,63 91,65.5 91,68 92,69.5 91.5,71 89.5,72 82.5,79 78,78.5 79,83 77.5,86.5 73,90.5 70.5,95 67,96.5 62,96 61,97 61,99.5 62.5,102.5 62,106 63.5,109 63.5,116 65,119.5 68,122 68,123.5 66.5,125.5 66.5,128 64,131.5 64,135 65.5,137.5 65.5,141.5 64,143.5 64,153 60.5,157 60.5,161.5 53.5,174.5 55.5,175 55.5,177 58.5,181 58.5,183.5 60,185.5 64,185.5 66,188.5 68,189 76.5,188.5 79.5,191.5 83,191 86.5,187 89,187.5 91,190.5 93.5,191.5 96.5,191.5 99.5,189 101.5,190 105,189.5 110,184 110,179 112,177 117,167 118.5,165.5 119,160.5 121,157.5 121,146 118.5,138.5 118.5,135 122,129.5 118.5,124.5 119,121.5 117.5,117.5 118.5,113.5 118,109 119,106.5 116.5,101.5 114.5,100.5 112.5,98 112.5,80 109.5,76 109.5,74 102.5,69.5 102.5,68 104,66 102,64 102,63 99.5,61.5 95.5,62Z","M100.5,63 96.5,64 94,67 94,70.5 92.5,73 86,76.5 83.5,80 81,80.5 78,87.5 70.5,96 66.5,97.5 63,97 62,98 62,99.5 63,100.5 63,106.5 65.5,112 65.5,117.5 70,121.5 70.5,123 68,126 67.5,128.5 65,132 65,135.5 67,140.5 65,144 65,152.5 61.5,157 61.5,161.5 59.5,164 58.5,168.5 61,171 61,173.5 60,174.5 57.5,174.5 57,177.5 61.5,184 66.5,182 70.5,187.5 80,187.5 82.5,188.5 85.5,185 87,184.5 94,190.5 97,190 98.5,187.5 104,189 108,185 109,183 108.5,178.5 114.5,171 115,167.5 117.5,164 117.5,159.5 118.5,158 118,154.5 120,150.5 120,147 117,139 117,136.5 121,129 117.5,125 118,122 116,115 117,112.5 116.5,108 115.5,107 116,103.5 115,102.5 110.5,102 111.5,99.5 111.5,94 112.5,92 111,88 111.5,84.5 110.5,79.5 108,77 107,74 102.5,72.5 100.5,70.5Z","M98.5,69.5 96,70 94.5,73.5 91.5,76 87,77 85.5,80 79.5,86 74,93.5 71,96.5 65,99 64,101 64,105.5 67.5,112 67,118 71,119.5 72.5,121.5 72.5,123 70.5,127 65.5,133 68.5,142 67,144 66,152.5 62.5,157 62.5,162 60.5,165.5 63.5,175 60.5,177 60.5,180.5 62,182 63.5,182 65,180 66.5,180 71.5,186.5 82.5,187 85.5,183.5 89,182.5 90.5,184 91.5,187 94.5,189.5 96,188.5 96.5,186 101.5,186.5 102.5,188 103.5,188 107,184 107,179 109.5,172.5 113,171 114,169.5 113,165 115.5,163.5 116.5,161 116.5,158.5 115,155 115.5,153.5 118.5,151 119,149 118,144 116,139.5 116,136.5 119.5,130.5 119.5,128.5 116.5,125 116,117.5 114,115.5 114,114 115.5,112 115,109 111.5,104.5 108.5,104 108.5,101.5 110.5,98 111.5,92.5 110,88.5 110.5,84.5 109,80 106,75 100.5,74Z","M104.5,75.5 96,75 90.5,78 88,78 87,80 79.5,87.5 74.5,95 72.5,97 68,99 64.5,103 65.5,106 69,110 68.5,117.5 71,118 76,122.5 77,125.5 77,129 76,130.5 70,129.5 67,132 66.5,135 69,138 70.5,142 68.5,144.5 68,150.5 64.5,157 65.5,159 64.5,160.5 65,164 64.5,166 63,167.5 63.5,172.5 67,176.5 71,184.5 73,186 82,186 86,182 91.5,180.5 97.5,185 102.5,185 105,182.5 105,179.5 107.5,175 107.5,172.5 109.5,170.5 112.5,170 112,164 115.5,160.5 115.5,159 113.5,156.5 114,151 117,150.5 117.5,149.5 115,138.5 117.5,129 116.5,128 115.5,124 115.5,118.5 112,114.5 112,112.5 113.5,110 110,106.5 106.5,105 110,96 110.5,91.5 109,89.5 109,85.5 107,78.5Z","M103.5,76.5 100.5,76.5 98,78 93,77.5 91,79 89,79 87.5,81.5 79.5,89 78.5,91.5 76.5,93.5 76,96 74.5,97.5 70,99 65.5,103.5 66,105 71,109.5 70.5,116.5 72,116.5 76,120.5 78.5,126.5 78.5,129 76.5,132 72,132 68,134 70.5,136.5 71.5,143 69.5,147 69.5,151 67,155 67.5,163.5 64,170 64.5,172 69.5,177.5 69.5,179.5 72,181.5 72,183.5 73,184.5 80,185.5 81.5,185 84,182 90.5,179.5 93,179.5 99,184 100,182.5 102.5,181.5 103,179.5 105,177.5 106,175.5 106,171.5 107.5,170 110.5,169 110.5,164.5 114,159.5 111,157 109.5,153 115.5,147.5 114,137.5 116,133.5 116,130 115,128.5 115.5,126 114,123.5 114.5,119 110,113 110,109.5 105.5,105.5 105.5,103 109.5,95 109.5,92 108,90 108,86 105.5,82.5 105.5,78.5Z","M102,78.5 94,79 91,80.5 90,80 87,85 85,85 80,90 77.5,94.5 77,97.5 73.5,100 70.5,100.5 68,103.5 68,104.5 72.5,109 72,112.5 74,115.5 74,117 77,120.5 79.5,127 79.5,129.5 76,133.5 72.5,134 72.5,142 71,147 71,150.5 68,157.5 69,165 66,168.5 65.5,171.5 74,180.5 77,180.5 78.5,184.5 81.5,183.5 82.5,180 87,180 93,177 94.5,177 95.5,180 96.5,180.5 101,180 103,176.5 101.5,173.5 99,172 99,171 100.5,170 102.5,172 104.5,169.5 103,168.5 103,166.5 104.5,165.5 107,166 109,164.5 109.5,157 106.5,153.5 106,151.5 107,150 111.5,149.5 114,147 113.5,135.5 115.5,132 114,129 114.5,126.5 113,124 113.5,120 109,114 108,109 104.5,105 106,98 108,96 108.5,93.5 107.5,91 107.5,87 105.5,85 104,81Z","M99.5,80 94.5,80 92,81 88.5,87 85.5,87.5 80.5,91 80,93 78.5,94.5 78,98.5 76.5,100 69.5,103 69.5,104 72.5,106.5 74,109 73.5,112.5 76,118 77.5,119.5 80.5,127.5 79.5,131 75.5,134.5 73.5,138 73,148 69,158 70,162.5 69,169 71,170.5 70.5,173.5 74.5,178.5 79.5,179.5 83,177 85,177 86,178 87.5,177 89.5,177.5 94.5,174.5 97,177.5 100,178 100,175.5 97,172.5 95.5,169 96.5,168 100,168 102.5,165 105.5,164 107.5,162 108,157.5 105,154 105,149.5 108,148 110.5,148 113,146 112.5,135.5 114,131.5 112,124 112,120 111,117.5 107.5,114.5 106.5,109 104.5,107 103.5,103 104,99.5 106.5,95.5 106.5,87 104.5,84Z","M98.5,81 92.5,82 92,89 86.5,88.5 82.5,90 79.5,95 79.5,99 75,103.5 75,105 76.5,106.5 76.5,109.5 75,111 75,113.5 80.5,124 81,129.5 74.5,138 74.5,148 71,155 70,160 71,162 71,167 74,172 77,173 78.5,174.5 78.5,177 82.5,175 86,175.5 91.5,173 93.5,168.5 95.5,166.5 99,166 105,162.5 107,159 103.5,154 104,149 106,147.5 111,146 112,144.5 111.5,135.5 112.5,134 112.5,130.5 111.5,128.5 110.5,119 105,114.5 102,100.5 99.5,98.5 100,97 103,95.5 105,93 105.5,87.5 102.5,83.5Z","M99,82.5 96,83 94.5,84.5 95,88 93,91 90,90 83.5,90.5 82,92.5 82,94.5 81,95 81,98 77,104.5 78,111 76.5,113 76.5,115 81.5,123.5 82.5,129 75.5,138.5 76,148 74,150.5 72,155.5 71.5,161 72,166 74.5,170.5 79.5,173.5 82.5,173 84.5,171.5 88.5,172 92,168.5 94.5,162.5 96,161 96,159.5 98,157.5 100.5,156.5 103,151.5 103,148 107.5,146 110.5,143.5 109.5,139.5 111.5,134 111.5,131.5 110.5,129.5 110,121 103.5,115 101.5,112 98.5,110 97.5,108 100,105.5 100,102 98,100 98,97.5 104,91 103,86 101.5,85.5Z","M91,166 88,166 88,168.5 90.5,168ZM90.5,91.5 87,92.5 84,92 84.5,94 78.5,104 78.5,109.5 79.5,112.5 78,115.5 83,123.5 83.5,129.5 77.5,138 79,139.5 79,142.5 77.5,144 78,147 74.5,152 73.5,157.5 74.5,158.5 73,159.5 73,165 75.5,169.5 77.5,171 79.5,169 81,170 85,169.5 85,167 86.5,165.5 86.5,162 87.5,161 90,161.5 92,164 92.5,163.5 91.5,161 97,157 101.5,151 103,146 102.5,144 103.5,143.5 106,144.5 108.5,142.5 108.5,137.5 110.5,134 109,122.5 106.5,120.5 106.5,119 94.5,107.5 95.5,105.5 98,105 98,103.5 96.5,101.5 96.5,97.5 95.5,95ZM101,88 98,89.5 98,92.5 99.5,92.5 100.5,91.5Z","M90,93.5 86.5,94 82,99.5 79.5,104.5 79.5,109.5 81,113 81,115.5 83.5,117 84.5,122 88,125.5 88.5,127.5 85.5,127.5 84.5,128.5 85.5,131.5 82,132.5 80,135.5 80.5,139 82,140.5 82.5,142.5 79,144.5 79.5,147.5 75.5,153 75.5,154 77.5,156 77,159 78,160 74.5,163 77.5,165.5 78,167 80,167 82.5,165 84,165 86,160.5 92,157 91.5,155 92.5,154 95,156 96.5,155.5 96.5,154 101,149 101,146 100,145 100.5,142 102,141 105.5,141.5 107.5,139.5 107.5,137.5 109,135 108.5,125 105.5,122 104,118 95.5,109.5 93,108 94.5,104 94.5,97.5 93,95 91,95Z","M87.5,95.5 83.5,99 82.5,102 81,103.5 81,110.5 82.5,114.5 86,115.5 88.5,117.5 87,121.5 92.5,129 91.5,130.5 90,130.5 87.5,134 84.5,134.5 82,137 83,140.5 88,146 87,147 84,145 81,145.5 80.5,148 77.5,152 77.5,154 79,157 78.5,158 80,160 79,163 79.5,164 82.5,164 85.5,159 89,156.5 89,154 90.5,152 93.5,152 94.5,150.5 99.5,148 98.5,145 99,142 102,139.5 106,139 108,135 108,132.5 107,131 107,125.5 104,122 101.5,117 98.5,115.5 96.5,112 92,108.5 93,103.5 92.5,98 91.5,96.5Z","M83,148 79.5,151.5 80,156 82.5,158 84.5,158 87,155.5 90,150 89,149ZM85,99.5 82,104 82,109.5 84,113.5 88,113 90,116 93.5,117 91,123 95,127.5 95,130 88.5,135.5 85.5,135.5 84,137.5 84,139 86.5,139.5 91.5,146.5 96.5,148.5 98,147 97,141.5 97.5,140.5 104,137 105.5,137 106.5,135.5 106.5,133 103.5,129.5 101.5,129 102,124.5 103,123.5 101,121.5 101,119.5 100,118.5 98.5,118.5 95,115 95.5,112.5 91,108.5 90.5,100.5 88.5,99.5Z","M87,151 84.5,150.5 83,152 83,154.5 84.5,155 87,152.5ZM95.5,132.5 93.5,133 91,136.5 88.5,137.5 89,141 94,146 96,145.5 95.5,139 97.5,137.5 100.5,137 100.5,135.5 99,133.5 96.5,133.5ZM94,112.5 92,111.5 90.5,112.5 90.5,114 92,114.5ZM86,102 84,103 82.5,107.5 84.5,112 87.5,110.5 90,110.5 89.5,106.5 86,104Z","M90.5,138 90,140.5 92.5,142 94,139 93.5,138ZM87,107 84.5,106.5 83.5,107.5 84.5,110 87,108Z","","","","","","","","","","","","","","","","","","","","",""]});
class CardArt{
 static W=200;
 static H=300;
 static Front(c,width){
return CardArt.Img($en(Func,c.Func)+"|"+$en(CardColor,c.Color)+$s(c.Mixed)+"|"+$en(Trans,c.Trans)+"|"+$s((c.Func===Func.Probe?$en(Faction,c.ProbeFaction)+"|"+$en(ProbeEffect,c.ProbeEffect)+"|"+$s(c.ProbeText):"")),(()=>CardArt.DrawFront(c)),width);
}
 static Plain(f,width){
return CardArt.Img("plain|"+$en(Func,f),(()=>CardArt.Framed((CardArt.Picture("情報卡_"+$s(Names.Of$4(f)))??CardArt.Fallback(f)),Theme.Brass)),width);
}
 static Back(width){
return CardArt.BackOf("卡背_功能卡","#D39A58",width);
}
 static RoleBack(width){
return CardArt.BackOf("卡背_角色卡","#6C8BB8",width);
}
 static IdBack(width){
return CardArt.BackOf("卡背_陣營卡","#3F8A5F",width);
}
 static BackOf(name,edge,width){
return CardArt.Img(name,(()=>{
let p=CardArt.Picture(name);
return p==null?CardArt.DrawBack():CardArt.Framed(p,Theme.B(edge));
}),width);
}
 static Identity(f,width){
return CardArt.Img("id|"+$en(Faction,f),(()=>(CardArt.Picture("身份_"+$s(Names.Of$3(f)))??CardArt.DrawIdentity(f))),width);
}
 static RoleCard(r,width){
return CardArt.Img("role|"+$en(Role,r),(()=>CardArt.Framed((CardArt.Picture("角色_"+$s(Names.Of$6(r)))??CardArt.RoleFallback(r)),Theme.Brass)),width);
}
 static FrontOrBack(c,width){
return c==null?CardArt.Back(width):CardArt.Front(c,width);
}
 static Img(key,draw,width){
let s;
if(!$C.tryGet(CardArt.cache,key,{get v(){return s;},set v($){s=$;}},null)){
s=CardArt.Bake(draw());
$ds(CardArt.cache,key,s);
}
let i=$init(new Image(),$o1=>{$o1.Source=s;$o1.Width=width;$o1.Height=width*300/200;$o1.Stretch=Stretch.Fill;});
RenderOptions.SetBitmapScalingMode(i,BitmapScalingMode.HighQuality);
return i;
}
 static Art(name,w,h){
let i=CardArt.Picture(name);
if(i!=null){
i.Width=w;
i.Height=h;
i.Stretch=Stretch.Fill;
}
return i;
}
 static Picture(name){
for(let ext of $it([".png",".jpg",".webp"])){try{
let p=IOPath.Combine(AppDomain.CurrentDomain.BaseDirectory,"Images",$s(name)+$s(ext));
if(!File.Exists(p)){continue;}
let b=new BitmapImage();
b.BeginInit();
b.CacheOption=BitmapCacheOption.OnLoad;
b.UriSource=new Uri(p);
b.EndInit();
b.Freeze();
let i=$init(new Image(),$o1=>{$o1.Source=b;$o1.Width=200;$o1.Height=300;$o1.Stretch=Stretch.UniformToFill;});
RenderOptions.SetBitmapScalingMode(i,BitmapScalingMode.HighQuality);
return i;
}catch($e){{}}}
return null;
}
 static Bake(e){
let size=new Size(200,300);
e.Measure(size);
e.Arrange(new Rect(size));
e.UpdateLayout();
let r=new RenderTargetBitmap(400,600,192,192,PixelFormats.Pbgra32);
r.Render(e);
r.Freeze();
return r;
}
 static Framed(pic,frame){
let g=$init(new Canvas(),$o1=>{$o1.Width=200;$o1.Height=300;});
g.Children.Add($init(new Border(),$o1=>{$o1.Width=200;$o1.Height=300;$o1.CornerRadius=new CornerRadius(13);$o1.Background=frame;}));
pic.Clip=new RectangleGeometry(new Rect(4,4,192,292),10,10);
g.Children.Add(pic);
return g;
}
 static Fallback(f){
let g=$init(new Canvas(),$o1=>{$o1.Width=200;$o1.Height=300;$o1.Background=Theme.B("#141C22");});
Theme.At(CardArt.Icon(f,Theme.Brass,110),45,70,g);
Theme.At(Theme.Center(Theme.Plain(Names.Of$4(f),30,Theme.Paper,true),200),0,225,g);
return g;
}
 static RoleFallback(r){
let g=$init(new Canvas(),$o1=>{$o1.Width=200;$o1.Height=300;$o1.Background=Theme.B("#141C22");});
Theme.At(CardArt.Avatar(Theme.BrassDark,130),35,50,g);
Theme.At(Theme.Center(Theme.Plain(Names.Of$6(r),30,Theme.Paper,true),200),0,225,g);
return g;
}
 static DrawFront(c){
let col=Theme.Of$1(c);
let g=$init(new Canvas(),$o1=>{$o1.Width=200;$o1.Height=300;});
g.Children.Add($init(new Border(),$o1=>{$o1.Width=200;$o1.Height=300;$o1.CornerRadius=new CornerRadius(13);$o1.Background=col;$o1.BorderBrush=Theme.Glow(c.Color);$o1.BorderThickness=new Thickness(1.5);}));
let pic=(CardArt.Picture("情報卡_"+$s(Names.Of$4(c.Func)))??CardArt.Fallback(c.Func));
g.Children.Add($init(new Viewbox(),$o1=>{$o1.Width=176;$o1.Height=264;$o1.Child=pic;$o1.Stretch=Stretch.Fill;}));
Canvas.SetLeft(g.Children[1],12);
Canvas.SetTop(g.Children[1],9);
if(c.Mixed){
let k=$init(new Border(),$o1=>{$o1.Width=36;$o1.Height=36;$o1.CornerRadius=new CornerRadius(0,0,12,0);$o1.Background=Theme.Black;});
let km=CardArt.Mark(CardColor.Black,19,Theme.Paper);
km.HorizontalAlignment=HorizontalAlignment.Center;
km.VerticalAlignment=VerticalAlignment.Center;
k.Child=km;
Theme.At(k,40,4,g);
}
let m=$init(new Border(),$o1=>{$o1.Width=36;$o1.Height=36;$o1.CornerRadius=new CornerRadius(12,0,c.Mixed?0:12,0);$o1.Background=Theme.Of(c.Color);});
let mk=CardArt.Mark(c.Color,19,Theme.Paper);
mk.HorizontalAlignment=HorizontalAlignment.Center;
mk.VerticalAlignment=VerticalAlignment.Center;
m.Child=mk;
Theme.At(m,4,4,g);
let tag=$init(new Border(),$o1=>{$o1.Background=Theme.Paper;$o1.CornerRadius=new CornerRadius(0,8,8,0);$o1.Width=74;$o1.Height=32;});
let sp=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;$o1.HorizontalAlignment=HorizontalAlignment.Center;$o1.VerticalAlignment=VerticalAlignment.Center;});
sp.Children.Add(CardArt.TransIcon(c.Trans,Theme.InkText));
let tt=Theme.Plain(Names.Of$2(c.Trans),18,Theme.InkText,true);
tt.Margin=new Thickness(4,0,0,0);
sp.Children.Add(tt);
tag.Child=sp;
Theme.At(tag,4,44,g);
if(c.Func===Func.Probe){
let t=Theme.Plain(Names.Describe(c),14.5,Theme.Paper,true);
t.LineHeight=20;
t.Margin=new Thickness(7,4,4,4);
Theme.At($init(new Border(),$o1=>{$o1.Child=t;$o1.Width=172;$o1.Background=Theme.B("#CC0B1220");}),14,128,g);
}
Theme.At(Theme.Center(Theme.Plain(Names.Intel$1(c),17,Theme.Paper,true),200),0,273,g);
return g;
}
 static DrawBack(){
let g=$init(new Canvas(),$o1=>{$o1.Width=200;$o1.Height=300;});
let rnd=new Random(7);
let sb=new StringBuilder();
let pool="0123456789ABCDEFGHJKLMNPQRSTUVWXYZ#*+=-:.";
for(let y=0;y<24;y++){
for(let x=0;x<25;x++){sb.Append("0123456789ABCDEFGHJKLMNPQRSTUVWXYZ#*+=-:."[rnd.Next("0123456789ABCDEFGHJKLMNPQRSTUVWXYZ#*+=-:.".length)]);}
sb.Append("\n");
}
let cipher=$init(new TextBlock(),$o1=>{$o1.Text=sb.ToString();$o1.FontFamily=Theme.Mono;$o1.FontSize=12;$o1.LineHeight=12;$o1.LineStackingStrategy=LineStackingStrategy.BlockLineHeight;$o1.Foreground=Theme.B("#4F7C80");$o1.Width=190;$o1.Height=288;$o1.ClipToBounds=true;});
g.Children.Add($init(new Border(),$o1=>{$o1.Width=200;$o1.Height=300;$o1.CornerRadius=new CornerRadius(14);$o1.Background=Theme.B("#13262C");$o1.BorderBrush=Theme.Brass;$o1.BorderThickness=new Thickness(5);$o1.Padding=new Thickness(6,3,0,0);$o1.Child=cipher;}));
Theme.At($init(new Ellipse(),$o1=>{$o1.Width=96;$o1.Height=96;$o1.Fill=Theme.B("#13262C");$o1.Stroke=Theme.Brass;$o1.StrokeThickness=4;}),52,102,g);
Theme.At($init(new Ellipse(),$o1=>{$o1.Width=80;$o1.Height=80;$o1.Stroke=Theme.Brass;$o1.StrokeThickness=1.5;}),60,110,g);
Theme.At(CardArt.Shape("M50,24 A15,15 0 0 1 58,52 L64,78 H36 L42,52 A15,15 0 0 1 50,24Z",Theme.Brass,null,0,72),64,113,g);
return g;
}
 static DrawIdentity(f){
let col=Theme.Of$2(f);
let g=$init(new Canvas(),$o1=>{$o1.Width=200;$o1.Height=300;});
g.Children.Add($init(new Border(),$o1=>{$o1.Width=200;$o1.Height=300;$o1.CornerRadius=new CornerRadius(14);$o1.Background=col;$o1.BorderBrush=Theme.Brass;$o1.BorderThickness=new Thickness(6);}));
Theme.At($init(new Ellipse(),$o1=>{$o1.Width=148;$o1.Height=148;$o1.Fill=Theme.Paper;}),26,34,g);
let p=f===Faction.Lurker?"M8,46 Q50,34 92,46 Q50,58 8,46Z M26,40 Q28,14 42,16 Q50,20 58,16 Q72,14 74,40 Q50,46 26,40Z M32,56 Q50,60 50,58 V92 Q34,84 32,56Z":f===Faction.Bureau?"M50,6 L86,18 V48 Q84,78 50,94 Q16,78 14,48 V18Z M50,24 L46,58 H54Z M34,66 H66 V72 H34Z":f===Faction.None?"M50,8 A42,42 0 1 1 49.9,8Z M50,22 A28,28 0 0 0 28,68 L68,28 A28,28 0 0 0 50,22Z M72,32 L32,72 A28,28 0 0 0 72,32Z":"M42,6 H58 V26 Q70,34 70,48 V90 H30 V48 Q30,34 42,26Z M36,54 H64 V76 H36Z";
Theme.At(CardArt.Shape(p,col,null,0,116),42,50,g);
Theme.At(Theme.Center(Theme.Plain(Names.Of$3(f),f===Faction.None?30:40,Theme.Paper,true),200),0,190,g);
Theme.At(Theme.Center(Theme.Plain(f===Faction.Lurker?"集滿 3 張紅色情報":f===Faction.Bureau?"集滿 3 張藍色情報":f===Faction.Bystander?"完成機密任務":"由致命香水取走",18,Theme.Paper),200),0,250,g);
return g;
}
 static Shape(path,fill,stroke,thick,size){
let c=$init(new Canvas(),$o1=>{$o1.Width=100;$o1.Height=100;});
CardArt.Add(c,path,fill,stroke,thick);
return $init(new Viewbox(),$o1=>{$o1.Width=size;$o1.Height=size;$o1.Child=c;});
}
 static Add(c,path,fill,stroke,thick){
let p=$init(new Path(),$o1=>{$o1.Data=Geometry.Parse(path);$o1.Fill=fill;$o1.Stroke=stroke;$o1.StrokeThickness=thick;$o1.StrokeLineJoin=PenLineJoin.Round;$o1.StrokeStartLineCap=PenLineCap.Round;$o1.StrokeEndLineCap=PenLineCap.Round;});
c.Children.Add(p);
return p;
}
 static Icon(f,ink,size){
let c=$init(new Canvas(),$o1=>{$o1.Width=100;$o1.Height=100;});
let pale=Theme.Paper;
{let a,b;switch(f){
case Func.Lock:
CardArt.Add(c,"M31,46 V32 A19,19 0 0 1 69,32 V46",null,ink,10);
CardArt.Add(c,"M24,44 H76 Q82,44 82,50 V88 Q82,94 76,94 H24 Q18,94 18,88 V50 Q18,44 24,44Z",ink,null,0);
CardArt.Add(c,"M50,57 A8,8 0 0 1 54,72 L57,84 H43 L46,72 A8,8 0 0 1 50,57Z",pale,null,0);
break;
case Func.Lure:
CardArt.Add(c,"M2,92 L32,44 L48,68 L62,50 L92,92Z",ink,null,0);
CardArt.Add(c,"M32,44 L40,56 L33,60 L26,54Z",pale,null,0);
CardArt.Add(c,"M26,28 Q52,2 82,24",null,ink,7);
CardArt.Add(c,"M84,6 L86,28 L64,28",null,ink,7);
break;
case Func.Intercept:
CardArt.Add(c,"M24,34 H76 V68 H24Z",ink,null,0);
CardArt.Add(c,"M26,37 L50,55 L74,37",null,pale,4);
CardArt.Add(c,"M6,28 V8 H26 M74,8 H94 V28 M94,72 V92 H74 M26,92 H6 V72",null,ink,8);
break;
case Func.Return:
CardArt.Add(c,"M22,32 H62 A22,22 0 0 1 62,78 H26",null,ink,12);
CardArt.Add(c,"M40,8 L16,32 L40,56",null,ink,12);
break;
case Func.Decode:
CardArt.Add(c,"M42,10 A32,32 0 1 1 41.9,10Z",pale,ink,9);
CardArt.Add(c,"M66,66 L90,90",null,ink,14);
CardArt.Add(c,"M27,33 H34 M42,33 H57 M27,43 H46 M54,43 H57 M27,53 H31 M39,53 H54",null,ink,5);
break;
case Func.Burn:
CardArt.Add(c,"M52,4 C56,26 82,36 80,64 C79,84 66,96 50,96 C34,96 20,84 20,64 C20,48 32,42 35,26 C43,33 45,40 46,46 C54,34 55,20 52,4Z",ink,null,0);
CardArt.Add(c,"M51,54 C57,64 64,68 62,79 C60,88 55,91 50,91 C44,91 38,87 38,79 C38,70 47,65 51,54Z",pale,null,0);
break;
case Func.Expose:
CardArt.Add(c,"M4,50 Q50,8 96,50 Q50,92 4,50Z",pale,ink,8);
CardArt.Add(c,"M50,34 A16,16 0 1 1 49.9,34Z",ink,null,0);
CardArt.Add(c,"M18,90 L82,10",null,ink,9);
break;
case Func.Probe:
CardArt.Add(c,"M16,8 H84 Q94,8 94,18 V58 Q94,68 84,68 H54 L34,92 V68 H16 Q6,68 6,58 V18 Q6,8 16,8Z",ink,null,0);
CardArt.Add(c,"M37,29 A13,12 0 1 1 53,40 Q50,42 50,48",null,pale,7);
CardArt.Add(c,"M50,54 A4,4 0 1 1 49.9,54Z",pale,null,0);
break;
case Func.None:
break;
case Func.Gamble:
CardArt.Add(c,"M22,10 H78 Q90,10 90,22 V78 Q90,90 78,90 H22 Q10,90 10,78 V22 Q10,10 22,10Z",ink,null,0);
CardArt.Add(c,"M30,22 A8,8 0 1 1 29.9,22Z M70,22 A8,8 0 1 1 69.9,22Z M50,42 A8,8 0 1 1 49.9,42Z M30,62 A8,8 0 1 1 29.9,62Z M70,62 A8,8 0 1 1 69.9,62Z",pale,null,0);
break;
case Func.Weigh:
CardArt.Add(c,"M50,10 V86 M28,90 H72 M14,26 H86",null,ink,8);
CardArt.Add(c,"M16,28 L4,58 M16,28 L28,58 M84,28 L72,58 M84,28 L96,58",null,ink,4);
CardArt.Add(c,"M2,58 H30 A14,14 0 0 1 2,58Z M70,58 H98 A14,14 0 0 1 70,58Z",ink,null,0);
break;
case Func.Reinforce:
CardArt.Add(c,"M10,24 H46 V82 H10Z",pale,ink,6);
CardArt.Add(c,"M24,14 H60 V72 H24Z",ink,pale,3);
CardArt.Add(c,"M78,44 V84 M58,64 H98",null,ink,12);
break;
case Func.Swap:
CardArt.Add(c,"M34,30 H66 V70 H34Z",ink,null,0);
CardArt.Add(c,"M37,33 L50,50 L63,33",null,pale,4);
CardArt.Add(c,"M10,44 V12 H78 M64,2 L80,12 L64,24",null,ink,8);
CardArt.Add(c,"M90,56 V88 H22 M36,76 L20,88 L36,98",null,ink,8);
break;
case Func.Transfer:
CardArt.Add(c,"M4,34 H48 V70 H4Z",ink,null,0);
CardArt.Add(c,"M7,37 L26,54 L45,37",null,pale,4);
CardArt.Add(c,"M56,52 H88 M74,34 L92,52 L74,70",null,ink,10);
break;
case Func.Doc:
CardArt.Add(c,"M20,6 H62 L82,26 V94 H20Z",pale,ink,7);
CardArt.Add(c,"M34,40 H68 M34,56 H68 M34,72 H54",null,ink,6);
break;
default:
a=CardArt.Add(c,"M18,16 H58 V84 H18Z",pale,ink,6);
a.RenderTransform=new RotateTransform((-14),38,50);
b=CardArt.Add(c,"M42,16 H82 V84 H42Z",ink,ink,6);
b.RenderTransform=new RotateTransform(12,62,50);
CardArt.Add(c,"M56,40 A9,9 0 1 1 67,48 Q64,50 64,55 M64,64 V65",null,pale,6);
break;
}}
return $init(new Viewbox(),$o1=>{$o1.Width=size;$o1.Height=size;$o1.Child=c;});
}
 static TransIcon(t,ink){
let c=$init(new Canvas(),$o1=>{$o1.Width=100;$o1.Height=100;});
if(t===Trans.Cipher){CardArt.Add(c,"M10,30 H22 M42,30 H90 M10,68 H58 M78,68 H90",null,ink,15);}
else {if(t===Trans.Direct){CardArt.Add(c,"M8,50 H82 M56,20 L88,50 L56,80",null,ink,14);}
else {
CardArt.Add(c,"M20,8 H80 V92 H20Z",null,ink,9);
CardArt.Add(c,"M36,34 H64 M36,52 H64 M36,70 H54",null,ink,8);
}}
return $init(new Viewbox(),$o1=>{$o1.Width=18;$o1.Height=18;$o1.Child=c;});
}
 static Mark(k,size,b){
return CardArt.Shape(k===CardColor.Red?"M50,8 A42,42 0 1 1 49.9,8Z":k===CardColor.Blue?"M50,4 L96,50 L50,96 L4,50Z":"M50,8 L96,92 H4Z",b,null,0,size);
}
 static Avatar(tint,size){
let c=$init(new Canvas(),$o1=>{$o1.Width=100;$o1.Height=100;});
CardArt.Add(c,"M50,0 A50,50 0 1 1 49.9,0Z",tint,null,0);
CardArt.Add(c,"M14,100 Q16,70 40,66 H60 Q84,70 86,100 Q50,112 14,100Z M35,42 H65 V56 Q62,70 50,70 Q38,70 35,56Z M16,42 Q50,32 84,42 Q50,50 16,42Z M32,37 Q34,16 44,18 Q50,21 56,18 Q66,16 68,37Z",Theme.Ink,null,0);
c.Clip=new EllipseGeometry(new Point(50,50),50,50);
return $init(new Viewbox(),$o1=>{$o1.Width=size;$o1.Height=size;$o1.Child=c;});
}
}
$lazy(CardArt,{
 cache:()=>new Map([])});
class ChatLine{
 Name=null;
 Text=null;
 Seat=0;
 Mine=false;
}
class ChatPanel extends Canvas{
 list=new StackPanel();
 view=null;
 box=null;
 back=null;
 send=null;
 head=null;
 title=null;
 arrow=null;
 fold=false;
 Open=true;
 Resized=null;
 unread=0;
 flip=null;
 get Typing(){
return this.box.IsKeyboardFocused;
}
 face=null;
 faces=$init(new Border(),$o1=>{$o1.Background=Theme.Ink;$o1.BorderBrush=Theme.Brass;$o1.BorderThickness=new Thickness(1.5);$o1.CornerRadius=new CornerRadius(8);$o1.Padding=new Thickness(7,7,3,3);});
 faceGrid=new WrapPanel();
 Say(){
let s=$T.String_Trim(this.box.Text);
if(s.length===0){return;}
this.box.Text="";
Session.Send($init(new Msg(),$o1=>{$o1.Kind="chat";$o1.Text=s;}));
}
 Toggle(){
this.Open=!this.Open;
this.unread=0;
this.Lay();
if(this.Resized!=null){this.Resized();}
this.view.ScrollToEnd();
}
 w=270;
 h=220;
 Wide(x){
this.w=x;
this.Lay();
}
 Tall(x){
this.h=x;
this.Lay();
}
 Lay(){
let y=this.Open?this.h:36;
this.Width=this.w;
this.Height=y;
this.back.Width=this.w;
this.back.Height=y;
this.head.Width=this.w;
this.view.Width=this.w-18;
this.view.Height=Math.max(20,this.h-36-50);
this.list.Width=this.w-34;
this.box.Width=this.w-20-114;
Canvas.SetLeft(this.face,this.w-120);
Canvas.SetTop(this.face,this.h-44);
this.faces.Width=Math.min(this.w-16,494);
Canvas.SetLeft(this.faces,this.w-8-this.faces.Width);
Canvas.SetTop(this.faces,this.h-52-(this.faces.Width>400?92:132));
Canvas.SetLeft(this.box,10);
Canvas.SetTop(this.box,this.h-44);
Canvas.SetLeft(this.send,this.w-70);
Canvas.SetTop(this.send,this.h-44);
if(!this.Open){this.faces.Visibility=Visibility.Collapsed;}
this.view.Visibility=this.box.Visibility=this.send.Visibility=this.face.Visibility=this.Open?Visibility.Visible:Visibility.Collapsed;
this.flip.Visibility=this.fold&&this.Open?Visibility.Visible:Visibility.Collapsed;
Canvas.SetLeft(this.flip,this.w-142);
(this.flip.Child).Text=Settings.ChatSide?"上下排列":"左右並排";
this.title.Text="聊天室"+$s((this.unread>0?"（"+this.unread+" 則新訊息）":""));
this.title.Foreground=this.unread>0?Theme.Paper:Theme.Brass;
if(this.fold){this.arrow.Text=this.Open?"收合 ▼":"展開 ▲";}
}
 Show(c){
let t=Theme.Plain("",this.fold?15:17,Theme.Paper);
t.Margin=new Thickness(0,2,0,2);
t.Inlines.Add($init(new Run($s(c.Name)+"："),$o1=>{$o1.Foreground=c.Mine?Theme.Good:Theme.Brass;$o1.FontWeight=FontWeights.Bold;}));
t.Inlines.Add(new Run(c.Text));
this.list.Children.Add(t);
if(this.list.Children.Count>200){this.list.Children.RemoveAt(0);}
if(!this.Open){
this.unread++;
this.Lay();
}
this.view.ScrollToEnd();
}
 constructor(fold){super();this.fold=fold;
this.back=$init(new Border(),$o1=>{$o1.Background=Theme.Panel;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1.5);$o1.CornerRadius=new CornerRadius(8);});
this.Children.Add(this.back);
this.title=Theme.Text("聊天室",fold?15:18,Theme.Brass,true);
this.arrow=Theme.Text(fold?"收合 ▼":"",13,Theme.Dim);
let bar=$init(new DockPanel(),$o1=>{$o1.LastChildFill=false;$o1.Margin=new Thickness(12,0,12,0);});
this.title.VerticalAlignment=this.arrow.VerticalAlignment=VerticalAlignment.Center;
bar.Children.Add(this.title);
DockPanel.SetDock(this.arrow,Dock.Right);
bar.Children.Add(this.arrow);
this.head=$init(new Border(),$o1=>{$o1.Child=bar;$o1.Height=32;$o1.Background=Brushes.Transparent;});
if(fold){
this.head.Cursor=Cursors.Hand;
$ev(this.head,"MouseLeftButtonUp",((s,e)=>{
e.Handled=true;
Sound.Play("按鈕");
this.Toggle();
}));
}
Canvas.SetTop(this.head,2);
this.Children.Add(this.head);
this.flip=Theme.Button("",(()=>{
Settings.ChatSide=!Settings.ChatSide;
Settings.Save();
this.Lay();
if(this.Resized!=null){this.Resized();}
this.view.ScrollToEnd();
}),Theme.PanelHi,13,72,25);
this.flip.ToolTip="切換聊天室的位置：在紀錄下方，或和紀錄左右並排";
Canvas.SetTop(this.flip,6);
this.Children.Add(this.flip);
this.view=$init(new ScrollViewer(),$o1=>{$o1.Content=this.list;$o1.VerticalScrollBarVisibility=ScrollBarVisibility.Auto;});
Canvas.SetLeft(this.view,12);
Canvas.SetTop(this.view,36);
this.Children.Add(this.view);
this.box=MenuPage.Box("",200);
this.box.Height=36;
this.box.FontSize=16;
this.box.MaxLength=60;
this.box.ToolTip="輸入文字後按 Enter 送出";
this.Children.Add(this.box);
$ev(this.box,"KeyDown",((s,e)=>{
if(e.Key===Key.Enter){
e.Handled=true;
this.Say();
}
}));
this.send=Theme.Button("送出",$m(this,"Say"),Theme.Blue,16,60,36);
this.Children.Add(this.send);
this.face=Theme.Button("😀",(()=>{
this.faces.Visibility=this.faces.Visibility===Visibility.Visible?Visibility.Collapsed:Visibility.Visible;
}),Theme.PanelHi,20,44,36);
this.face.ToolTip="快速送出表情";
this.Children.Add(this.face);
for(let s of $it(ChatPanel.Faces)){
let k=$T.String_Split(s,["　"])[0];
let b=Theme.Button(k,(()=>{
this.faces.Visibility=Visibility.Collapsed;
Session.Send($init(new Msg(),$o1=>{$o1.Kind="chat";$o1.Text=k;}));
}),Theme.PanelHi,21,36,36);
b.Padding=new Thickness(0,0,0,0);
b.Margin=new Thickness(0,0,4,4);
b.ToolTip=$T.String_Split(s,["　"])[1];
this.faceGrid.Children.Add(b);
}
this.faces.Child=this.faceGrid;
this.faces.Visibility=Visibility.Collapsed;
this.Children.Add(this.faces);
this.Tall(220);}
}
$lazy(ChatPanel,{
 Faces:()=>["😀　開心","😂　笑死","😎　得意","😏　奸笑","😍　喜歡","🥺　拜託","😭　大哭","😡　生氣","😱　嚇到","😳　尷尬","🤔　懷疑","🙄　翻白眼","😴　等到睡著","🤫　噓","🤡　小丑","💀　死了","👍　讚","🙏　感謝"]});
class CodexPage extends Canvas{
 list=new Canvas();
 detail=new Canvas();
 now=0;
 watch=null;
 Fill(){
this.list.Children.Clear();
for(let i=0;i<Roles.All.length;i++){
let r=Roles.All[i];
let s=Stats.Of(r.Id);
let on=r.Id===this.now;
let c=$init(new Canvas(),$o1=>{$o1.Width=104;$o1.Height=178;$o1.Background=Brushes.Transparent;$o1.Cursor=Cursors.Hand;});
if(on){c.Children.Add($init(new Border(),$o1=>{$o1.Width=108;$o1.Height=156;$o1.Background=Theme.Paper;$o1.CornerRadius=new CornerRadius(8);}));}
Theme.At(CardArt.RoleCard(r.Id,100),4,3,c);
Theme.At(Theme.Center(Theme.Text(s.Used===0?"未使用":s.Used+" 次・"+$s(s.Rate),14,s.Used===0?Theme.Line:on?Theme.Brass:Theme.Dim,true),108),0,157,c);
$ev(c,"MouseLeftButtonUp",((o,e)=>{
Sound.Play("按鈕");
this.now=r.Id;
this.Fill();
}));
Theme.At(c,i%7*116,Math.trunc(i/7)*185,this.list);
}
this.Detail();
}
 Detail(){
let r=Roles.Get(this.now);
let s=Stats.Of(this.now);
this.detail.Children.Clear();
this.detail.Children.Add($init(new Border(),$o1=>{$o1.Width=530;$o1.Height=735;$o1.Background=Theme.Panel;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1.5);$o1.CornerRadius=new CornerRadius(10);}));
Theme.At(CardArt.RoleCard(this.now,220),20,20,this.detail);
let p=$init(new StackPanel(),$o1=>{$o1.Width=256;});
Theme.At(p,258,20,this.detail);
p.Children.Add(Theme.Text("我的戰績",20,Theme.Brass,true));
let row=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;$o1.Margin=new Thickness(0,6,0,10);});
p.Children.Add(row);
for(let k of $it([["使用",$T.Int32_ToString(s.Used)],["獲勝",$T.Int32_ToString(s.Wins)],["勝率",s.Rate]])){
let b=$init(new StackPanel(),$o1=>{$o1.Width=84;});
b.Children.Add(Theme.Text(k[1],30,Theme.Paper,true));
b.Children.Add(Theme.Text(k[0],14,Theme.Dim));
row.Children.Add(b);
}
CodexPage.Way(p,s,"潛伏勝利",s.Count(Faction.Lurker,[WinWay.Faction]),s.Count(Faction.Lurker,[WinWay.MateFaction]),Theme.Red);
CodexPage.Way(p,s,"軍情勝利",s.Count(Faction.Bureau,[WinWay.Faction]),s.Count(Faction.Bureau,[WinWay.MateFaction]),Theme.Blue);
CodexPage.Way(p,s,"醬油勝利",s.Count(null,[WinWay.Mission]),(-1),Theme.Of$2(Faction.Bystander));
CodexPage.Way(p,s,"共同獲勝",s.Count(null,[WinWay.Shared,WinWay.Escort]),(-1),Theme.Good);
CodexPage.Way(p,s,"最後倖存",s.Count(null,[WinWay.Last]),s.Count(null,[WinWay.MateLast]),Theme.Dim);
CodexPage.Way(p,s,"殲滅敵方",s.Count(null,[WinWay.Wipe]),s.Count(null,[WinWay.MateWipe]),Theme.Bad);
if(this.watch!=null){Theme.At(Theme.Button("▶　觀看技能與特殊勝利動畫",this.watch,Theme.BrassDark,18,490,42),20,362,this.detail);}
Theme.At(GamePage.RoleTextFit(r,490,17,this.watch!=null?250:300),20,this.watch!=null?416:366,this.detail);
let say=Theme.Text("點一下試聽角色台詞",14,Theme.Dim);
say.Width=490;
Canvas.SetBottom(say,(-688));
Canvas.SetLeft(say,22);
this.detail.Children.Add(say);
for(let i=0;i<Emotes.Names.length;i++){
let k=i;
Theme.At(Theme.Button(Emotes.Names[i],(()=>{
Sound.Hush();
let bad=Sound.Voice(Emotes.Voice(r.Id,k));
say.Text=(bad??"「"+$s(Emotes.Text(r.Id,k))+"」");
say.Foreground=bad==null?Theme.Paper:Theme.Bad;
}),Theme.B("#2F7D5B"),14,94,32),20+i*99,692,this.detail);
}
}
 static Way(p,s,name,self,mate,c){
let n=self+Math.max(0,mate);
let d=$init(new DockPanel(),$o1=>{$o1.LastChildFill=false;$o1.Width=250;});
d.Children.Add(Theme.Text(name,15.5,n>0?Theme.Paper:Theme.Dim,n>0));
let q=Theme.Text(n+" 次",15.5,n>0?Theme.Paper:Theme.Dim,n>0);
DockPanel.SetDock(q,Dock.Right);
d.Children.Add(q);
p.Children.Add(d);
let bar=$init(new Canvas(),$o1=>{$o1.Width=250;$o1.Height=6;$o1.Background=Theme.Ink;$o1.HorizontalAlignment=HorizontalAlignment.Left;});
if(n>0){bar.Children.Add($init(new Border(),$o1=>{$o1.Width=250*n/s.Wins;$o1.Height=6;$o1.Background=c;}));}
p.Children.Add(bar);
let m=Theme.Text(mate<0||n===0?"":$s((name==="殲滅敵方"?"自己存活 ":"自己達成 "))+self+$s((name==="殲滅敵方"?"　自己已出局 ":"　隊友達成 "))+mate,11.5,Theme.Dim);
m.Height=15;
p.Children.Add(m);
}
 constructor(close,first=0,menu=false){super();this.now=first;
if(menu){this.watch=(()=>{
let r=this.now;
App.Win.Show(GamePage.Theater(r,(()=>App.Win.Show(new CodexPage(close,r,true)))));
});}
this.Width=1440;
this.Height=860;
this.Background=Theme.Felt;
Stats.Load();
let t=Theme.Text("角色圖鑑",46,Theme.Paper,true);
t.FontFamily=Theme.Kai;
Theme.At(t,40,24,this);
let used=$L.Sum(Roles.All,((r)=>Stats.Of(r.Id).Used)),wins=$L.Sum(Roles.All,((r)=>Stats.Of(r.Id).Wins));
Theme.At(Theme.Text(used===0?"還沒有戰績，打完一局就會開始記錄":"總計　使用 "+used+" 次　獲勝 "+wins+" 次　勝率 "+$s($T.Round(100*wins/used))+"%",20,Theme.Brass,true),260,44,this);
Theme.At(Theme.Button("關閉",close,null,18,120,44),1290,28,this);
Theme.At(this.list,40,100,this);
Theme.At(this.detail,880,100,this);
this.Fill();}
}
class GamePage extends Canvas{
 async Play(e,nv){
let who=this.NameOf(e.Seat),tgt=this.NameOf(e.Target);
this.seen=nv;
if(e.Type===Ev.Prepare){this.NewLog();}
this.Learn(nv);
{let peek,rp,tp,gs,note;switch(e.Type){
case Ev.Prepare:
this.shownLimit.clear();
this.valorBy=(-1);
this.notes.clear();
this.marks.clear();
this.CloseEmotes();
this.CloseNote();
this.overPanel(null);
this.Log("遊戲開始",Theme.Brass,true);
break;
case Ev.RoleSet:
(await this.FxRoles(nv));
break;
case Ev.Reroll:
this.Log($s(this.Tag(e.Seat))+"重骰了角色",Theme.Paper);
GamePage.Play1("重骰");
if(this.panel==null){(await this.Banner($s(who)+"重骰了角色",420,Theme.Paper));}
break;
case Ev.Mulligan:
(await this.FxMulligan(e,who));
break;
case Ev.Skill:
this.Log($s(this.Tag(e.Seat))+"發動【"+$s(Names.Of$5(e.Skill))+"】"+$s((e.Target>=0&&e.Target!==e.Seat?"→ "+$s(this.Tag(e.Target)):"")),Theme.B("#C9A6F0"),true);
(await this.FxSkill(e,who));
break;
case Ev.Shift:
(await this.FxShift(e,who,tgt));
break;
case Ev.Flip:
this.Log($s(this.Tag(e.Seat))+$s((e.Flag?"翻開角色：":"蓋伏了角色："))+$s(Names.Of$6(e.Role)));
GamePage.Play1(e.Flag?"翻開角色":"蓋伏角色");
(await this.FxFlipBig(e.Flag?CardArt.RoleBack(170):CardArt.RoleCard(e.Role,170),e.Flag?CardArt.RoleCard(e.Role,170):CardArt.RoleBack(170),this.SeatPos(e.Seat),420));
break;
case Ev.Unmask:
this.Log($s(this.Tag(e.Seat))+"翻開身份牌："+$s(Names.Of$3(e.Factions[0])),Theme.Paper,true);
GamePage.Play1("翻開身份");
(await this.FxFlipBig(CardArt.IdBack(170),CardArt.Identity(e.Factions[0],170),this.SeatPos(e.Seat),800));
break;
case Ev.Peek:
this.Log($s(this.Tag(e.Seat))+"與"+$s(this.Tag(e.Target))+"互相查看了身份牌",Theme.Paper);
if(e.Factions!=null){
let o=e.Seat===this.v.Me?1:0;
GamePage.Play1("翻開身份");
this.Log($s((o===1?this.Tag(e.Target):this.Tag(e.Seat)))+"的身份是"+$s(Names.Of$3(e.Factions[o]))+"（只有你知道）",Theme.Brass,true);
(await this.FxFlipBig(CardArt.IdBack(170),CardArt.Identity(e.Factions[o],170),this.SeatPos(o===1?e.Target:e.Seat),1300));
}
else {(await this.Bubble(e.Target,"互看身份",Theme.B("#6A4A8C"),500));}
break;
case Ev.Reveal:
if(e.Card==null){break;}
peek=e.Skill===Skill.ZhenXiang;
this.Log(peek?"你檢視了"+$s(this.Tag(e.Target))+"的試探：猜測"+$s(Names.Of$3(e.Card.ProbeFaction))+"，猜中"+$s((e.Card.ProbeEffect===ProbeEffect.Draw?"抽 1":"棄 1")):"牌庫頂是"+$s(Names.Intel$1(e.Card))+"【"+$s(Names.Of$4(e.Card.Func))+"】，展示後放回",Theme.Glow$1(e.Card));
GamePage.Play1("抽牌");
(await this.FxFlipBig(CardArt.Back(170),CardArt.Front(e.Card,170),peek?this.SeatPos(e.Target):GamePage.DeckPos,peek?1500:900));
break;
case Ev.Replaced:
this.Log($s(this.Tag(e.Seat))+"調包：傳遞中的情報換成了"+$s(Names.Intel$1(e.Card))+"【"+$s(Names.Of$4(e.Card.Func))+"】",Theme.Glow$1(e.Card),true);
GamePage.Play1("交牌");
if(this.v.Transit==null){break;}
GamePage.Hide(this.transitEl);
rp=this.TransitPos(this.v.Transit.At);
(await Task.WhenAll([this.Fly(CardArt.FrontOrBack(this.v.Transit.Card,84),rp,GamePage.DiscardPos,620,1,0.85,0,70),this.Fly(CardArt.Front(e.Card,84),new Point(GamePage.CX,285),rp,620,1.3,1,0,(-70))]));
(await Anim.Wait(500));
break;
case Ev.Transferred:
this.Log($s(this.Tag(e.Seat))+"把情報轉移給"+$s(this.Tag(e.Target))+"，"+$s(this.Tag(e.Target))+"必須接收",Theme.Paper,true);
GamePage.Play1("傳出直達");
(await this.Bubble(e.Seat,"轉移！",Theme.BrassDark,480));
break;
case Ev.DocRead:
this.Log($s(this.Tag(e.Seat))+$s((e.Flag?"依公開文件抽 1 張牌，不是":"看了公開文件但不能抽牌，所以是"))+$s(Names.Of$3(e.Card.Color===CardColor.Red?Faction.Lurker:e.Card.Color===CardColor.Blue?Faction.Bureau:Faction.Bystander)),Theme.Paper);
(await this.Bubble(e.Seat,e.Flag?"抽 1 張":"不抽牌",Theme.BrassDark,480));
break;
case Ev.Swap:
this.Log($s(this.Tag(e.Seat))+"將傳遞中的情報與牌庫頂調換",Theme.Paper);
GamePage.Play1("交牌");
if(this.v.Transit==null){break;}
GamePage.Hide(this.transitEl);
tp=this.TransitPos(this.v.Transit.At);
(await Task.WhenAll([this.Fly(CardArt.FrontOrBack(this.v.Transit.Card,84),tp,GamePage.DeckPos,620,1,0.85,0,70),this.Fly(CardArt.FrontOrBack(e.Card,84),GamePage.DeckPos,tp,620,0.85,1,0,(-70))]));
break;
case Ev.Unveil:
this.Log("傳遞中的情報被翻開："+$s(Names.Intel$1(e.Card))+"【"+$s(Names.Of$4(e.Card.Func))+"】",Theme.Glow$1(e.Card),true);
GamePage.Play1("翻開角色");
if(this.v.Transit==null){break;}
GamePage.Hide(this.transitEl);
(await this.Flip(e.Card,this.TransitPos(this.v.Transit.At),84,2.1));
(await Anim.Wait(850));
break;
case Ev.TakeId:
this.Log($s(this.Tag(e.Seat))+"移除自己的身份牌，取得了"+$s(this.Tag(e.Target))+"的身份牌",Theme.Paper,true);
GamePage.Play1("翻開身份");
if(e.Factions!=null){
this.Log("你現在的身份是"+$s(Names.Of$3(e.Factions[0]))+"（只有你知道）",Theme.Brass,true);
(await this.FxFlipBig(CardArt.IdBack(170),CardArt.Identity(e.Factions[0],170),this.SeatPos(e.Target),1500));
}
else {(await this.Fly(CardArt.IdBack(110),this.SeatPos(e.Target),this.SeatPos(e.Seat),800,1,0.6,360,80));}
break;
case Ev.Guarded:
this.Log($s(this.Tag(e.Seat))+"靠【合金裝備】擋下第 "+e.Count+" 張黑色情報，沒有死亡",Theme.Good,true);
(await this.FxGuard(e,who));
break;
case Ev.Join:
this.Log($s(this.Tag(e.Seat))+"放棄機密任務，加入"+$s(Names.Of$3(e.Factions[0]))+"！改為集滿 3 張"+$s((e.Factions[0]===Faction.Lurker?"紅色":"藍色"))+"情報獲勝",Theme.B(e.Factions[0]===Faction.Lurker?"#FF8A7A":"#8FC0FF"),true);
(await this.FxJoin(e,who,tgt));
break;
case Ev.Rescue:
this.Log($s(this.Tag(e.Seat))+"拯救了"+$s(this.Tag(e.Target))+"，燒毀 "+e.Count+" 張假情報",Theme.Good,true);
GamePage.Play1("救援");
(await Task.WhenAll([this.Ring(this.SeatPos(e.Target),Theme.Good,330,700),this.Bubble(e.Target,"獲救！",Theme.Good,900)]));
break;
case Ev.GameStart:
(await this.FxStart(e,nv));
break;
case Ev.TurnStart:
if(e.Flag){this.LogLap(e.Count);}
this.Log("— "+$s(this.Tag(e.Seat))+"的回合 —",Theme.Brass,true);
GamePage.Play1("回合開始");
this.v.Turn=e.Seat;
this.v.Sent=false;
this.Render();
(await this.Banner(e.Seat===this.v.Me?"輪到你了":$s(who)+"的回合",620,e.Seat===this.v.Me?Theme.Brass:Theme.Paper));
break;
case Ev.Draw:
(await this.FxDraw(e,who));
break;
case Ev.Reshuffle:
this.Log("牌庫用完，棄牌堆洗成新牌庫");
GamePage.Play1("洗牌");
(await Task.WhenAll($L.Select($L.Range(0,8),((i)=>GamePage.Later(i*45,(()=>this.Fly(CardArt.Back(72),GamePage.DiscardPos,GamePage.DeckPos,380,1,1,180)))))));
break;
case Ev.PlayCard:
(await this.FxPlay(e,who,tgt));
break;
case Ev.Negated:
(await this.FxNegate(e,who,tgt));
break;
case Ev.Fizzle:
this.Log("【"+$s((e.Func===Func.None?Names.Of$5(e.Skill):Names.Of$4(e.Func)))+"】沒有生效");
GamePage.Play1("失效");
(await this.FadeCenter(GamePage.StackCard(null,e.Func,e.Skill,this.v.Seats[e.Seat].Role,116),"沒有生效"));
break;
case Ev.Locked:
this.Log($s(this.Tag(e.Target))+"被鎖定，本回合傳到就必須接收",Theme.Paper);
GamePage.Play1("鎖定");
(await this.FxIconTo(Func.Lock,e.Target,"鎖定！"));
break;
case Ev.Lured:
this.Log($s(this.Tag(e.Target))+"被調虎離山，不參與這次傳遞",Theme.Paper);
GamePage.Play1("調虎離山");
(await this.FxLure(e.Target));
break;
case Ev.Intercepted:
this.Log($s(this.Tag(e.Seat))+"截獲了這份情報！",Theme.Paper);
GamePage.Play1("截獲");
(await this.FxIntercept(e,nv));
break;
case Ev.Returned:
this.Log($s(this.Tag(e.Seat))+"退回情報，改為反方向",Theme.Paper);
GamePage.Play1("退回");
(await this.FxReturn());
break;
case Ev.Decoded:
gs=e.Count>0?"猜"+$s(Names.Of((e.Count-1)))+"色，":"";
this.Log(e.Card!=null&&e.Seat===this.v.Me?"你"+$s(gs)+"破譯了情報："+$s(Names.Intel$1(e.Card)):$s(this.Tag(e.Seat))+$s(gs)+"破譯並查看了情報",Theme.Paper);
GamePage.Play1("破譯");
(await this.FxDecode(e));
break;
case Ev.Burned:
this.Log($s(this.Tag(e.Seat))+"燒毀了"+$s((e.Seat===e.Target?"自己":this.Tag(e.Target)))+"面前的 1 張"+$s((e.Card!=null?Names.Intel$1(e.Card):"情報")),Theme.Paper);
if(e.Skill===Skill.DianShe){
(await this.FxSnipe(e));
break;
}
GamePage.Play1("燒毀");
(await this.FxBurn(e));
break;
case Ev.ProbeResult:
(await this.FxProbe(e,who,tgt));
(await this.FxExposed(e,nv,who,tgt));
break;
case Ev.ChaosStart:
this.Log("真偽莫辨：翻出 "+e.Count+" 張牌，每人隨機獲得一張",Theme.Paper);
GamePage.Play1("真偽莫辨");
(await this.FxChaos(e.Count));
this.chaosLeft=e.Count;
break;
case Ev.Declare:
(await this.FxDeclare(e,nv,who,tgt));
break;
case Ev.Move:
if(e.Seat===e.Target){break;}
GamePage.Play1("傳到下家");
GamePage.Hide(this.transitEl);
if(this.v.Transit==null){
(await this.Fly(CardArt.FrontOrBack(e.Card,84),this.TransitPos(e.Seat),this.TransitPos(e.Target),520,1,1,0,34));
break;
}
GamePage.Hide(this.transitTag);
note=this.TransitTag();
(await Task.WhenAll([this.Fly(CardArt.FrontOrBack(e.Card,84),this.TransitPos(e.Seat),this.TransitPos(e.Target),520,1,1,0,34),this.Fly(note,this.TagPos(e.Seat,note),this.TagPos(e.Target,note),520)]));
break;
case Ev.Refuse:
this.Log($s(this.Tag(e.Seat))+"不接收");
GamePage.Play1("拒收");
if(this.transitEl!=null){
let tt=new TranslateTransform();
this.transitEl.RenderTransform=tt;
let a=this.Bubble(e.Seat,"不接收",Theme.PanelHi,520);
(await Anim.Run(330,((x)=>tt.X=Math.sin(x*19)*9*(1-x)),false));
(await a);
}
break;
case Ev.Receive:
(await this.FxReceive(e,who));
break;
case Ev.Death:
(await this.FxDeath(e,nv,who));
break;
case Ev.OutOfIntel:
this.Log($s(this.Tag(e.Seat))+"傳不出情報，輸掉遊戲",Theme.Bad,true);
GamePage.Play1("輸掉");
(await this.FxStamp(e.Seat,"輸掉"));
break;
case Ev.GameOver:
this.v=nv;
this.Render();
(await this.FxOver(e,nv));
break;
}}
}
 chaosLeft=0;
 static Hide(e){
if(e!=null){e.Visibility=Visibility.Hidden;}
}
 static async Later(ms,f){
(await Anim.Wait(ms));
(await f());
}
 Put(e,p,scale=1){
return new GamePage_Sprite(this.fx,e,p,scale);
}
 async Fly(e,a,b,ms,s0=1,s1=1,spin=0,arc=0){
let q=this.Put(e,a,s0).Inside();
(await Anim.Run(ms,((x)=>{
q.At(new Point(Anim.Lerp(a.X,b.X,x),Anim.Lerp(a.Y,b.Y,x)-Math.sin(x*3.1415926535897931)*arc));
q.Scale(Anim.Lerp(s0,s1,x)*(1+Math.sin(x*3.1415926535897931)*arc/300));
q.Rot(spin*x);
})));
q.Kill();
}
 async Banner(text,hold,color){
let t=Theme.Text(text,46,color,true);
t.TextAlignment=TextAlignment.Center;
t.TextWrapping=TextWrapping.NoWrap;
t.HorizontalAlignment=HorizontalAlignment.Center;
let b=$init(new Border(),$o1=>{$o1.Child=t;$o1.Background=Theme.B("#E00E141A");$o1.Width=GamePage.TW;$o1.Padding=new Thickness(0,14,0,18);});
let q=this.Put(b,new Point(GamePage.CX+5,285));
(await Anim.Run(180,((x)=>{
q.Fade(x);
q.ScaleX(1,0.4+0.6*x);
})));
(await Anim.Wait(hold));
(await Anim.Run(180,((x)=>q.Fade(1-x))));
q.Kill();
}
 async Bubble(seat,text,bg,hold){
let p=this.SeatPos(seat);
let t=Theme.Plain(text,22,Theme.Paper,true);
t.MaxWidth=300;
t.TextAlignment=TextAlignment.Center;
let b=$init(new Border(),$o1=>{$o1.Child=t;$o1.Background=bg;$o1.BorderBrush=Theme.Paper;$o1.BorderThickness=new Thickness(2);$o1.CornerRadius=new CornerRadius(12);$o1.Padding=new Thickness(16,7,16,9);});
let q=this.Put(b,new Point(seat===this.v.Me?p.X+40:p.X,p.Y<100?p.Y+98:p.Y-(seat===this.v.Me?128:100)),0.3).Inside();
(await Anim.Run(180,((x)=>{
q.Scale(0.3+0.7*x);
q.Fade(x);
})));
(await Anim.Wait(hold));
(await Anim.Run(160,((x)=>q.Fade(1-x))));
q.Kill();
}
 async FadeCenter(e,text){
let q=this.Put(e,new Point(GamePage.CX,285));
let t=this.Put(Theme.Text(text,26,Theme.Bad,true),new Point(GamePage.CX,397));
(await Anim.Run(650,((x)=>{
q.Fade(1-x);
q.Scale(1-0.2*x);
})));
(await Anim.Wait(200));
t.Kill();
q.Kill();
}
 async Arrow(a,b,c,hold){
let dx=b.X-a.X,dy=b.Y-a.Y,len=Math.sqrt(dx*dx+dy*dy);
if(len<60){return;}
dx/=len;
dy/=len;
a=new Point(a.X+dx*70,a.Y+dy*70);
b=new Point(b.X-dx*90,b.Y-dy*60);
let l=$init(new Line(),$o1=>{$o1.X1=a.X;$o1.Y1=a.Y;$o1.X2=a.X;$o1.Y2=a.Y;$o1.Stroke=c;$o1.StrokeThickness=8;$o1.StrokeStartLineCap=PenLineCap.Round;});
let h=$init(new Polygon(),$o1=>{$o1.Fill=c;$o1.Points=$init(new PointCollection(),$o2=>{$o2.Add(new Point(0,(-17)));$o2.Add(new Point(30,0));$o2.Add(new Point(0,17));});$o1.RenderTransform=$init(new TransformGroup(),$o2=>{{let $p3=$o2.Children;$p3.Add(new RotateTransform(Math.atan2(dy,dx)*180/3.1415926535897931));$p3.Add(new TranslateTransform());}});});
let ht=(h.RenderTransform).Children[1];
this.fx.Children.Add(l);
this.fx.Children.Add(h);
(await Anim.Run(260,((x)=>{
l.X2=ht.X=Anim.Lerp(a.X,b.X,x);
l.Y2=ht.Y=Anim.Lerp(a.Y,b.Y,x);
})));
(await Anim.Wait(hold));
this.fx.Children.Remove(l);
this.fx.Children.Remove(h);
}
 async Ring(p,c,size,ms){
let e=$init(new Ellipse(),$o1=>{$o1.Width=size;$o1.Height=size;$o1.Stroke=c;$o1.StrokeThickness=6;});
let q=this.Put(e,p,0.3);
(await Anim.Run(ms,((x)=>{
q.Scale(0.3+x);
q.Fade(1-x);
})));
q.Kill();
}
 async FxStart(e,nv){
GamePage.Play1("開局");
let shade=$init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;$o1.Fill=Theme.B("#D00E141A");});
this.fx.Children.Add(shade);
let back=this.Put(CardArt.IdBack(230),new Point(GamePage.CX,350));
(await Anim.Wait(350));
(await Anim.Run(200,((x)=>back.ScaleX(1-x,1))));
back.Kill();
let id=this.Put(CardArt.Identity(nv.Identity,230),new Point(GamePage.CX,350));
(await Anim.Run(200,((x)=>id.ScaleX(x,1))));
this.Put(Theme.Text("你的身份："+$s(Names.Of$3(nv.Identity))+"（請保密）",30,Theme.Paper,true),new Point(GamePage.CX,560));
if(nv.Identity===Faction.Bystander){this.Put(Theme.Text("機密任務："+$s(Roles.Get(nv.Seats[nv.Me].Role).Mission),24,Theme.Brass,true),new Point(GamePage.CX,610));}
(await Anim.Wait(nv.Identity===Faction.Bystander?3200:1900));
this.fx.Children.Clear();
let deal=[];
for(let r=0;r<3;r++){for(let i=0;i<nv.Seats.length;i++){
let s=i;
deal.push(GamePage.Later((r*nv.Seats.length+i)*60,(()=>this.Fly(CardArt.Back(60),GamePage.DeckPos,s===nv.Me?this.HandCenter():this.SeatPos(s),320))));
}}
GamePage.Play1("洗牌");
(await Task.WhenAll(deal));
this.Log("由"+$s(this.Tag(e.Seat))+"先開始");
}
 async FxDraw(e,who){
this.Log(e.Count===0?"牌庫和棄牌堆都空了，"+$s(this.Tag(e.Seat))+"沒有牌可抽":$s(this.Tag(e.Seat))+"抽了 "+e.Count+" 張牌");
if(e.Count===0){return;}
GamePage.Play1("抽牌");
let me=e.Seat===this.v.Me;
let l=[];
for(let i=0;i<e.Count;i++){
let k=i;
l.push(GamePage.Later(k*130,(async ()=>{
let to=me?new Point(this.HandCenter().X+(k-(e.Count-1)/2)*146,this.HandCenter().Y):this.SeatPos(e.Seat);
if(!me){
(await this.Fly(CardArt.Back(72),GamePage.DeckPos,to,380,1,0.7));
return;
}
(await this.Fly(CardArt.Back(128),GamePage.DeckPos,new Point(to.X,to.Y-60),380,0.55,1));
let b=this.Put(CardArt.Back(128),new Point(to.X,to.Y-60));
(await Anim.Run(110,((x)=>b.ScaleX(1-x,1))));
b.Kill();
let f=this.Put(CardArt.Front(e.Cards[k],128),new Point(to.X,to.Y-60));
(await Anim.Run(110,((x)=>f.ScaleX(x,1))));
(await Anim.Wait(260));
(await Anim.Run(180,((x)=>f.At(new Point(to.X,to.Y-60+60*x)))));
})));
}
(await Task.WhenAll(l));
}
 async FxPlay(e,who,tgt){
let ex=e.Func===Func.Expose;
let hit=ex?$L.FirstOrDefault(this.v.Stack,((x)=>x.Id===e.Target)):null;
let role=this.v.Seats[e.Seat].Role;
let nm=e.Func===Func.None?"技能【"+$s(Names.Of$5(e.Skill))+"】":"【"+$s(Names.Of$4(e.Func))+"】"+$s((e.Skill!==Skill.None?"（"+$s(Names.Of$5(e.Skill))+"）":""));
this.Log($s(this.Tag(e.Seat))+$s((hit!=null?"對"+$s(this.Tag(hit.Seat))+"的【"+$s(Names.Of$4(hit.Func))+"】使用【識破】":e.Target>=0&&!ex?"對"+$s((e.Target===e.Seat?"自己":this.Tag(e.Target)))+"使用"+$s(nm):"使用"+$s(nm))),Theme.Paper);
if(e.Skill!==Skill.None&&e.Func!==Func.None){(await this.FxSkill(e,who));}
GamePage.Play1("出牌");
let h;
if(e.Seat===this.v.Me&&e.Card!=null&&$C.tryGet(this.handEl,e.Card.Id,{get v(){return h;},set v($){h=$;}},null)){GamePage.Hide(h);}
let from=e.Seat===this.v.Me?this.HandCenter():this.SeatPos(e.Seat),c=new Point(GamePage.CX,285);
let q=this.Put(GamePage.StackCard(e.Card,e.Func,e.Skill,role,200),from,0.3);
(await Anim.Run(360,((x)=>{
q.At(new Point(Anim.Lerp(from.X,c.X,x),Anim.Lerp(from.Y,c.Y,x)));
q.Scale(0.3+0.7*x);
})));
if(e.Func===Func.Probe){GamePage.Play1("試探");}
let ring=this.Ring(c,Theme.Brass,330,420);
if(e.Target>=0&&!ex&&e.Target!==e.Seat){(await this.Arrow(c,this.SeatPos(e.Target),Theme.Brass,e.Card!=null&&e.Func===Func.Probe?1100:480));}
else {if(hit!=null){
let t=this.Put($init(new Border(),$o1=>{$o1.Child=Theme.Text("識破第 "+hit.No+" 張："+$s(this.NameOf(hit.Seat))+"的【"+$s(GamePage.StackName(hit))+"】",24,Theme.Paper,true);$o1.Background=Theme.Bad;$o1.CornerRadius=new CornerRadius(6);$o1.Padding=new Thickness(14,4,14,6);}),new Point(GamePage.CX,463));
(await Anim.Run(160,((x)=>t.Fade(x))));
(await Anim.Wait(820));
t.Kill();
}
else {(await Anim.Wait(620));}}
(await ring);
let n=this.v.Stack.length;
let to=this.StackPos(n,n+1);
let move=[];
for(let i=0;i<n;i++){
let dx=this.StackPos(i,n+1).X-this.StackPos(i,n).X;
let el;
if($C.tryGet(this.stackEl,this.v.Stack[i].Id,{get v(){return el;},set v($){el=$;}},null)){move.push(({Key:el,Value:dx}));}
for(let t of $it(this.stackTags)){if(t.Key===i){move.push(({Key:t.Value,Value:dx}));}}
}
let start=$L.ToList($L.Select(move,((m)=>Canvas.GetLeft(m.Key))));
(await Anim.Run(180,((x)=>{
q.At(new Point(Anim.Lerp(c.X,to.X,x),Anim.Lerp(c.Y,to.Y,x)));
q.Scale(1-0.42*x);
for(let i=0;i<move.length;i++){Canvas.SetLeft(move[i].Key,start[i]+move[i].Value*x);}
})));
}
 async FxNegate(e,who,tgt){
this.Log($s(this.Tag(e.Target))+"的【"+$s(Names.Of$4(e.Func))+"】被識破，無效",Theme.Bad);
GamePage.Play1("識破");
let el;
let p=new Point(GamePage.CX,285);
let k=$L.FirstOrDefault(this.v.Stack,((x)=>x.Id===e.Count));
if($C.tryGet(this.stackEl,e.Count,{get v(){return el;},set v($){el=$;}},null)){
p=new Point(Canvas.GetLeft(el)+58,Canvas.GetTop(el)+87);
GamePage.Hide(el);
}
let card=this.Put(GamePage.StackCard(k==null?null:k.Card,e.Func,k==null?Skill.None:k.Skill,this.v.Seats[e.Target].Role,170),p);
let x1=this.Put(CardArt.Shape("M14,14 L86,86 M86,14 L14,86",null,Theme.Bad,15,180),p,2.2);
(await Anim.Run(200,((x)=>x1.Scale(2.2-1.2*x))));
let ring=this.Ring(p,Theme.Bad,300,380);
let rnd=new Random();
let bits=$L.ToList($L.Select($L.Range(0,16),((i)=>{
let a=i*3.1415926535897931/8,d=110+rnd.Next(120),z=10+rnd.Next(16);
return ({A:a,D:d,S:this.Put($init(new Polygon(),$o1=>{$o1.Points=$init(new PointCollection(),$o2=>{$o2.Add(new Point(0,0));$o2.Add(new Point(z,z*0.4));$o2.Add(new Point(z*0.3,z));});$o1.Fill=Theme.Paper;}),p)});
})));
(await Anim.Run(560,((x)=>{
for(let b of $it(bits)){
b.S.At(new Point(p.X+Math.cos(b.A)*b.D*x,p.Y+Math.sin(b.A)*b.D*x+60*x*x));
b.S.Rot(300*x);
b.S.Fade(1-x);
}
card.Fade(1-x);
card.Rot(8*x);
x1.Fade(1-Math.max(0,x*2-1));
}),false));
(await ring);
}
 async FxIconTo(f,seat,word){
let c=new Point(GamePage.CX,285);
let p=this.SeatPos(seat);
let q=this.Put(CardArt.Icon(f,Theme.Brass,130),c,1.2);
(await Anim.Run(420,((x)=>{
q.At(new Point(Anim.Lerp(c.X,p.X,x),Anim.Lerp(c.Y,p.Y,x)));
q.Scale(1.2+Math.sin(x*3.1415926535897931)*0.5-0.3*x);
})));
let r=this.Ring(p,Theme.Brass,260,420);
let b=this.Bubble(seat,word,Theme.BrassDark,420);
(await Anim.Run(420,((x)=>q.Rot(Math.sin(x*22)*10*(1-x))),false));
(await r);
(await b);
}
 async FxLure(seat){
let p=this.SeatPos(seat);
let dir=p.X<GamePage.CX-100?(-1):1;
let b=this.Bubble(seat,"調虎離山",Theme.BrassDark,700);
let el;
let steps=$L.ToList($L.Select($L.Range(0,6),((i)=>GamePage.Later(i*150,(async ()=>{
let s=this.Put(CardArt.Shape("M50,6 C70,6 74,34 66,54 C60,66 40,66 34,54 C26,34 30,6 50,6Z M38,72 H62 C64,92 36,92 38,72Z",Theme.Paper,null,0,34),new Point(p.X+dir*(i*30-60),p.Y+(i%2===0?(-14):14)));
s.Rot(dir*90);
(await Anim.Run(700,((x)=>s.Fade(1-x))));
s.Kill();
})))));
if($C.tryGet(this.seatEl,seat,{get v(){return el;},set v($){el=$;}},null)){(await Anim.Run(800,((x)=>el.Opacity=1-0.45*x)));}
(await Task.WhenAll(steps));
(await b);
}
 async FxIntercept(e,nv){
let a=this.TransitPos(this.v.Transit.At),b=this.TransitPos(e.Seat);
let c=nv.Transit==null?null:nv.Transit.Card;
let q=this.Put(CardArt.Shape("M6,28 V8 H26 M74,8 H94 V28 M94,72 V92 H74 M26,92 H6 V72",null,Theme.Bad,7,170),a,2.4).Inside();
(await Anim.Run(300,((x)=>{
q.Scale(2.4-1.4*x);
q.Rot(90*x);
})));
GamePage.Hide(this.transitEl);
GamePage.Hide(this.transitTag);
let k=this.Put(CardArt.FrontOrBack(c,84),a).Inside();
(await Anim.Run(330,((x)=>{
let p=new Point(Anim.Lerp(a.X,b.X,x),Anim.Lerp(a.Y,b.Y,x));
k.At(p);
q.At(p);
k.Scale(1+Math.sin(x*3.1415926535897931)*0.4);
})));
(await Task.WhenAll([this.Ring(b,Theme.Bad,230,380),this.Bubble(e.Seat,"截獲！",Theme.Bad,480)]));
}
 async FxReturn(){
let p=this.TransitPos(this.v.Transit.At);
let q=this.Put(CardArt.Icon(Func.Return,Theme.Brass,150),p,0.4).Inside();
(await Anim.Run(620,((x)=>{
q.Scale(0.4+0.7*x);
q.Rot((-360)*x);
})));
let b=this.Bubble(this.v.Transit.At,"退回！",Theme.BrassDark,300);
(await Anim.Run(300,((x)=>q.Fade(1-x))));
(await b);
}
 async FxDecode(e){
let p=this.TransitPos(this.v.Transit.At);
let see=e.Card!=null&&e.Seat===this.v.Me&&this.v.Transit.Trans!==Trans.Text;
let g=this.Put(CardArt.Icon(Func.Decode,Theme.Brass,110),p).Inside();
let rnd=new Random();
let tx=$init(new TextBlock(),$o1=>{$o1.FontFamily=Theme.Mono;$o1.FontSize=22;$o1.Foreground=Theme.Good;$o1.FontWeight=FontWeights.Bold;$o1.Text="00000000\n00000000";});
this.Put(tx,new Point(p.X,p.Y-88)).Inside();
let last=(-1);
(await Anim.Run(900,((x)=>{
g.At(new Point(p.X+Math.cos(x*9)*34,p.Y+Math.sin(x*9)*40));
let k=Math.trunc((x*18));
if(k===last){return;}
last=k;
tx.Text=$T.newString($L.ToArray($L.Select($L.Range(0,17),((i)=>i===8?"\n":"0123456789ABCDEF#*"[rnd.Next(18)]))));
}),false));
g.Kill();
tx.Text="";
if(!see){
(await this.Bubble(e.Seat,"破譯完成",Theme.BrassDark,420));
return;
}
GamePage.Hide(this.transitEl);
let at=((await this.Flip(e.Card,p,84,2.1))).Pos;
let t=this.Put(Theme.Text("只有你看得到",18,Theme.Brass,true),new Point(at.X,at.Y<160?at.Y+152:at.Y-142));
(await Anim.Wait(950));
t.Kill();
}
 async Flip(c,p,w,grow){
let b=this.Put(CardArt.Back(w*grow),p,1/grow).Inside();
(await Anim.Run(170,((x)=>{
let k=Anim.Lerp(1/grow,1,x/2);
b.ScaleX(k*(1-x),k);
})));
b.Kill();
let f=this.Put(CardArt.Front(c,w*grow),p,0).Inside();
(await Anim.Run(190,((x)=>{
let k=Anim.Lerp(1/grow,1,0.5+x/2);
f.ScaleX(k*x,k);
})));
return f;
}
 async FxBurn(e){
let W=170,H=255,FW=340,FH=500;
let p=new Point(GamePage.CX,305),to=this.IntelPos(e.Target);
let c=this.Put(CardArt.Front(e.Card,170),to,0.25);
(await Anim.Run(280,((x)=>{
c.Scale(0.25+0.75*x);
c.At(new Point(Anim.Lerp(to.X,p.X,x),Anim.Lerp(to.Y,p.Y,x)));
})));
let fire=CardArt.Art("特效_燃燒",3060,4000);
let hot=null;
if(fire!=null){
let box=$init(new Canvas(),$o1=>{$o1.Width=340;$o1.Height=500;$o1.ClipToBounds=true;$o1.IsHitTestVisible=false;});
box.Children.Add(fire);
hot=this.Put(box,new Point(p.X,p.Y-67.5));
}
let n=BurnData.Shape.length,last=(-1);
(await Anim.Run(n*1000/30,((x)=>{
let i=Math.min(n-1,Math.trunc((x*n)));
if(i===last){return;}
last=i;
let d=BurnData.Shape[i];
if(d.length===0){c.Fade(0);}
else {c.E.Clip=Geometry.Parse(d);}
if(fire!=null){
Canvas.SetLeft(fire,(-340)*(i%9));
Canvas.SetTop(fire,(-500)*(Math.trunc(i/9)));
}
}),false));
c.Kill();
if(hot!=null){hot.Kill();}
}
 shownLimit=new Set([]);
 valorBy=(-1);
 async FxSkill(e,who){
let own=Roles.IsLimit(e.Skill)?this.LimitFx(e,who,""):null;
if(own!=null){
$C.setAdd(this.shownLimit,e.Seat*1000+e.Skill);
this.valorBy=e.Skill===Skill.ShaShen?e.Seat:(-1);
(await own);
return;
}
if(this.shownLimit.has(e.Seat*1000+e.Skill)){return;}
if(e.Skill===Skill.BenSe&&this.valorBy===e.Seat){
this.valorBy=(-1);
return;
}
let limit=Roles.IsLimit(e.Skill);
GamePage.Play1(limit?"技能_限定":"技能_"+$s(Names.Of$5(e.Skill)));
let role=e.Role!==Role.None?e.Role:this.v.Seats[e.Seat].Role;
let band=this.Put($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=250;$o1.Fill=Theme.B("#E60E141A");}),new Point(GamePage.CX+5,285));
let l1=this.Put($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=4;$o1.Fill=Theme.Brass;}),new Point(GamePage.CX+5,160));
let l2=this.Put($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=4;$o1.Fill=Theme.Brass;}),new Point(GamePage.CX+5,410));
let pic=this.Put(CardArt.RoleCard(role,190),new Point((-120),285));
let sp=new StackPanel();
sp.Children.Add(Theme.Text($s(GamePage.Lead(who,role))+$s((limit?"・限定技能":"")),24,limit?GamePage.LimitText:Theme.Dim,true));
sp.Children.Add(Theme.Text(Names.Of$5(e.Skill),66,limit?GamePage.LimitText:Theme.Paper,true));
let tx=this.Put(sp,new Point(1300,285));
(await Anim.Run(300,((x)=>{
pic.At(new Point((-120)+420*x,285));
tx.At(new Point(1300-640*x,285));
band.ScaleX(1,x);
l1.Fade(x);
l2.Fade(x);
})));
(await Anim.Run(560,((x)=>{
pic.At(new Point(300+16*x,285));
tx.At(new Point(660-16*x,285));
}),false));
(await Anim.Run(200,((x)=>{
for(let q of $it([band,l1,l2,pic,tx])){q.Fade(1-x);}
})));
for(let q of $it([band,l1,l2,pic,tx])){q.Kill();}
}
 async FxFlipBig(back,front,from,hold){
let c=new Point(GamePage.CX,285);
let b=this.Put(back,from,0.25);
(await Anim.Run(260,((x)=>{
b.At(GamePage.Lerp(from,c,x));
b.Scale(0.25+0.75*x);
})));
(await Anim.Run(130,((x)=>b.ScaleX(1-x,1))));
b.Kill();
let f=this.Put(front,c);
(await Anim.Run(130,((x)=>f.ScaleX(x,1))));
(await Anim.Wait(hold));
(await Anim.Run(220,((x)=>{
f.At(GamePage.Lerp(c,from,x));
f.Scale(1-0.75*x);
})));
f.Kill();
}
 async FxRoles(nv){
this.v=nv;
this.Render();
this.Log("所有人選定角色，潛伏角色先蓋伏");
(await this.FxOpening(nv));
}
 async FxMulligan(e,who){
this.Log($s(this.Tag(e.Seat))+"更換了全部手牌",Theme.Paper);
GamePage.Play1("換牌");
let me=e.Seat===this.v.Me;
let p=me?this.HandCenter():this.SeatPos(e.Seat);
if(me){this.handLayer.Children.Clear();}
(await Task.WhenAll($L.Select($L.Range(0,e.Count),((i)=>GamePage.Later(i*60,(()=>this.Fly(CardArt.Back(72),new Point(p.X+(i-1)*30,p.Y),GamePage.DeckPos,280,1,1,180)))))));
(await Task.WhenAll($L.Select($L.Range(0,e.Count),((i)=>GamePage.Later(i*60,(()=>this.Fly(CardArt.Back(72),GamePage.DeckPos,new Point(p.X+(i-1)*30,p.Y),280)))))));
if(!me||e.Cards==null){return;}
let f=$L.ToList($L.Select(e.Cards,((c,i)=>this.Put(CardArt.Front(c,128),new Point(p.X+(i-1)*138,p.Y)))));
(await Anim.Run(200,((x)=>{
for(let q of $it(f)){q.ScaleX(x,1);}
})));
(await Anim.Wait(500));
}
 ZonePos(z,seat){
return z===Zone.Deck?GamePage.DeckPos:z===Zone.Discard||seat<0?GamePage.DiscardPos:z===Zone.Intel?this.IntelPos(seat):seat===this.v.Me?this.HandCenter():this.SeatPos(seat);
}
 async FxShift(e,who,tgt){
let n=e.Count+" 張"+$s((e.From===Zone.Intel?"情報":"手牌"));
let what=e.Cards!=null&&(e.From===Zone.Intel||e.To===Zone.Discard)?"（"+$s($T.String_Join("、",$L.Select(e.Cards,((c)=>$s(Names.Of$1(c))+"・"+$s(Names.Of$4(c.Func))))))+"）":"";
this.Log(e.To===Zone.Hand&&e.From===Zone.Intel?$s((e.Target===e.Seat?$s(this.Tag(e.Seat))+"收回自己面前的 ":$s(this.Tag(e.Target))+"拿走"+$s(this.Tag(e.Seat))+"面前的 "))+$s(n)+$s(what):e.To===Zone.Hand?$s(this.Tag(e.Target))+"獲得"+$s(this.Tag(e.Seat))+"的 "+$s(n):$s(this.Tag(e.Seat))+$s((e.From===Zone.Intel?"面前":""))+"的 "+$s(n)+$s((e.To===Zone.Deck?"放回牌庫頂":"進入棄牌堆"))+$s(what),Theme.Paper);
GamePage.Play1(e.To===Zone.Discard?"棄牌":"交牌");
let a=this.ZonePos(e.From,e.Seat),b=this.ZonePos(e.To,e.Target),m=new Point(GamePage.CX,285);
(await Task.WhenAll($L.Select($L.Range(0,e.Count),((i)=>GamePage.Later(i*90,(async ()=>{
let c=new Point(m.X+(i-(e.Count-1)/2)*120,m.Y);
let q=this.Put(CardArt.FrontOrBack(e.Cards==null?null:e.Cards[i],112),a,0.4);
(await Anim.Run(300,((x)=>{
q.At(GamePage.Lerp(a,c,x));
q.Scale(0.4+0.6*x);
})));
(await Anim.Wait(e.Cards!=null?520:160));
(await Anim.Run(300,((x)=>{
q.At(GamePage.Lerp(c,b,x));
q.Scale(1-0.5*x);
})));
q.Kill();
}))))));
}
 async FxProbe(e,who,tgt){
if(!e.Flag){
this.Log($s(this.Tag(e.Target))+"宣稱：「"+$s(e.Text)+"」",Theme.Paper);
GamePage.Play1("試探_宣稱");
(await this.Bubble(e.Target,"「"+$s(e.Text)+"」",Theme.BrassDark,1100));
return;
}
if(e.Count===1){
this.Log($s(this.Tag(e.Target))+"依試探結果抽 1 張牌",Theme.Paper);
GamePage.Play1("試探_宣稱");
(await this.Bubble(e.Target,"抽 1 張牌",Theme.BrassDark,700));
return;
}
if(e.Card==null){
this.Log($s(this.Tag(e.Target))+"應棄 1 張牌，但沒有手牌",Theme.Paper);
GamePage.Play1("試探_宣稱");
(await this.Bubble(e.Target,"沒有手牌可棄",Theme.BrassDark,700));
return;
}
this.Log($s(this.Tag(e.Target))+"依試探結果棄掉【"+$s(Names.Of$4(e.Card.Func))+"】（"+$s(Names.Of$1(e.Card))+"）",Theme.Paper);
GamePage.Play1("棄牌");
let b=this.Bubble(e.Target,"棄 1 張牌",Theme.BrassDark,700);
(await this.Fly(CardArt.Front(e.Card,116),e.Target===this.v.Me?this.HandCenter():this.SeatPos(e.Target),GamePage.DiscardPos,560,0.7,0.62,0,60));
(await b);
}
 static Learned(e,nv){
let l=nv.Seats[e.Target].Probes;
if(l==null||l.length===0){return Faction.None;}
let now=GamePage.Truth(l[l.length-1],nv,e.Target);
return $L.Any($L.Take(l,l.length-1),((r)=>GamePage.Truth(r,nv,e.Target)!==Faction.None))?Faction.None:now;
}
 static Sure(seat,w){
let l=w.Seats[seat].Probes;
if(l==null||l.length===0){return Faction.None;}
let left=GamePage.Open(seat,w);
for(let r of $it(l)){
if(r.Unsure||r.Old){continue;}
if(r.Result!==ProbeResult.Claim){return r.Guess;}
$C.remove(left,r.Guess);
}
return left.length===1&&$L.Any(l,((r)=>!r.Unsure&&!r.Old))?left[0]:Faction.None;
}
 static Open(seat,w){
let all=[Faction.Lurker,Faction.Bureau,Faction.Bystander];
if(w.Setup==null){return all;}
return $L.ToList($L.Where(all,((f)=>$L.Count($L.Range(0,w.Seats.length),((i)=>i!==seat&&GamePage.Holds(i,w)===f))<w.Setup[f])));
}
 static Holds(i,w){
let s=w.Seats[i];
if(s.Joined){return Faction.Bystander;}
if(i===w.Me){return w.Identity;}
if(s.Identity>=0){return s.Identity;}
if(s.Probes==null){return Faction.None;}
let hit=$L.LastOrDefault(s.Probes,((r)=>!r.Unsure&&!r.Old&&r.Result!==ProbeResult.Claim));
return hit==null?Faction.None:hit.Guess;
}
 static Truth(r,nv,seat){
if(r.Unsure||r.Old){return Faction.None;}
let g=r.Guess;
if(r.Result!==ProbeResult.Claim){return g;}
let left=GamePage.Open(seat,nv);
$C.remove(left,g);
return left.length===1?left[0]:Faction.None;
}
 async FxExposed(e,nv,who,tgt){
let f=GamePage.Learned(e,nv);
if(f===Faction.None){return;}
let mine=e.Target===nv.Me;
let p=this.SeatPos(e.Target),c=new Point(GamePage.CX+5,305);
let ink=mine?Theme.Bad:f===Faction.Lurker?Theme.B("#FF6B70"):Theme.Word(f);
this.Log(mine?"你的身份被"+$s(this.Tag(e.Seat))+"看穿了":"確定"+$s(this.Tag(e.Target))+"是"+$s(Names.Of$3(f)),mine?Theme.Bad:Theme.Brass,true);
let dark=$init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;$o1.Fill=Theme.B("#0A0F14");$o1.Opacity=0;});
this.fx.Children.Add(dark);
let edge=$init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;$o1.Opacity=0;$o1.Fill=new RadialGradientBrush(Color.FromArgb(0,200,30,40),Color.FromArgb(230,150,16,28));});
if(mine){this.fx.Children.Add(edge);}
GamePage.Play1("試探");
let aim=this.Put(GamePage.Scope(ink,210),p,2.4);
(await Anim.Run(420,((x)=>{
dark.Opacity=0.74*x;
aim.Scale(2.4-1.5*x);
aim.Rot((-120)*(1-x));
aim.Fade(Math.min(1,x*1.6));
})));
let ring=this.Ring(p,ink,190,380);
(await Anim.Wait(130));
let back=this.Put(CardArt.IdBack(190),p,0.25);
(await Anim.Run(330,((x)=>{
back.At(GamePage.Lerp(p,c,x));
back.Scale(0.25+0.75*x);
back.Rot((-14)*(1-x));
aim.Fade(1-x);
})));
aim.Kill();
(await Anim.Run(120,((x)=>back.ScaleX(1-x,1))));
back.Kill();
GamePage.Play1("翻開身份");
let rays=this.Put(GamePage.Rays(ink,520),c,0.4);
let id=this.Put(CardArt.Identity(f,190),c);
let flash=$init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;$o1.Fill=ink;$o1.Opacity=0;});
this.fx.Children.Add(flash);
let spin=Anim.Run(2100,((x)=>{
rays.Rot(50*x);
rays.Fade(x<0.08?x/0.08*0.5:x>0.85?(1-x)/0.15*0.5:0.5);
if(mine){edge.Opacity=x>0.85?(1-x)/0.15:0.5+0.14*Math.cos(x*13);}
}),false);
(await Anim.Run(170,((x)=>{
id.ScaleX(x,1);
rays.Scale(0.4+0.6*x);
flash.Opacity=0.45*(1-x);
})));
this.fx.Children.Remove(flash);
(await ring);
let say=new StackPanel();
let t1=Theme.Text(mine?"你的身份被看穿了！":$s(tgt)+"的真實陣營",mine?36:25,mine?Theme.B("#FF8A8E"):Theme.Paper,true);
t1.HorizontalAlignment=HorizontalAlignment.Center;
t1.TextWrapping=TextWrapping.NoWrap;
say.Children.Add(t1);
let t2=Theme.Text(mine?$s(who)+"已經知道你是"+$s(Names.Of$3(f)):Names.Of$3(f),mine?23:46,mine?Theme.Paper:ink,true);
t2.HorizontalAlignment=HorizontalAlignment.Center;
t2.TextWrapping=TextWrapping.NoWrap;
say.Children.Add(t2);
let tx=this.Put(say,new Point(c.X,c.Y+205));
tx.Fade(0);
let show=Anim.Run(240,((x)=>{
tx.Fade(x);
tx.At(new Point(c.X,c.Y+225-20*x));
}));
(await Anim.Wait(160));
let st=this.Put($init(new Border(),$o1=>{$o1.Child=Theme.Text("身份曝光",30,Theme.B("#FFF3DC"),true);$o1.Background=Theme.B("#A01822");$o1.BorderBrush=Theme.B("#FFF3DC");$o1.BorderThickness=new Thickness(3);$o1.CornerRadius=new CornerRadius(6);$o1.Padding=new Thickness(14,4,14,7);}),new Point(c.X+92,c.Y-112),3);
st.Rot(12);
(await Anim.Run(170,((x)=>{
st.Scale(3.2-2.1*x);
st.Fade(x);
})));
GamePage.Play1("檔案蓋章");
(await Anim.Run(330,((x)=>{
let k=Math.sin(x*34)*10*(1-x);
id.At(new Point(c.X+k,c.Y));
st.At(new Point(c.X+92+k,c.Y-112));
}),false));
(await show);
(await spin);
(await Anim.Run(280,((x)=>{
id.At(GamePage.Lerp(c,p,x));
id.Scale(1-0.8*x);
id.Fade(1-x*0.6);
st.Fade(1-x);
tx.Fade(1-x);
dark.Opacity=0.74*(1-x);
})));
this.fx.Children.Remove(dark);
this.fx.Children.Remove(edge);
for(let q of $it([rays,id,st,tx])){q.Kill();}
}
 static Scope(c,d){
let g=$init(new Canvas(),$o1=>{$o1.Width=d;$o1.Height=d;});
Theme.At($init(new Ellipse(),$o1=>{$o1.Width=d;$o1.Height=d;$o1.Stroke=c;$o1.StrokeThickness=5;}),0,0,g);
Theme.At($init(new Ellipse(),$o1=>{$o1.Width=d*0.72;$o1.Height=d*0.72;$o1.Stroke=c;$o1.StrokeThickness=2;$o1.Opacity=0.7;}),d*0.14,d*0.14,g);
let m=d/2,n=d*0.17;
for(let q of $it([[m-3,-(n)/2,6,n*1.5],[m-3,d-n,6,n*1.5],[-(n)/2,m-3,n*1.5,6],[d-n,m-3,n*1.5,6]])){Theme.At($init(new Rectangle(),$o1=>{$o1.Width=q[2];$o1.Height=q[3];$o1.Fill=c;}),q[0],q[1],g);}
return g;
}
 static Rays(c,r){
let g=$init(new Canvas(),$o1=>{$o1.Width=r*2;$o1.Height=r*2;});
for(let i=0;i<16;i++){
let a=i*3.1415926535897931/8,w=i%2===0?0.075:0.04,k=i%2===0?r:r*0.78;
g.Children.Add($init(new Polygon(),$o1=>{$o1.Fill=c;$o1.Opacity=i%2===0?0.55:0.35;$o1.Points=$init(new PointCollection(),$o2=>{$o2.Add(new Point(r,r));$o2.Add(new Point(r+Math.cos(a-w)*k,r+Math.sin(a-w)*k));$o2.Add(new Point(r+Math.cos(a+w)*k,r+Math.sin(a+w)*k));});}));
}
return g;
}
 async FxChaos(n){
let l=$L.ToList($L.Select($L.Range(0,n),((i)=>this.Put(CardArt.Back(84),GamePage.DeckPos))));
(await Anim.Run(420,((x)=>{
for(let i=0;i<n;i++){l[i].At(GamePage.Lerp(GamePage.DeckPos,GamePage.ChaosPos(i,n,0),x));}
})));
(await Anim.Run(900,((x)=>{
for(let i=0;i<n;i++){
l[i].At(GamePage.ChaosPos(i,n,x*3.1415926535897931*4));
l[i].Rot(x*360);
}
})));
}
 static Lerp(a,b,x){
return new Point(Anim.Lerp(a.X,b.X,x),Anim.Lerp(a.Y,b.Y,x));
}
 static ChaosPos(i,n,turn){
let a=turn+i*3.1415926535897931*2/Math.max(1,n);
return new Point(GamePage.CX+Math.cos(a)*110,285+Math.sin(a)*70);
}
 async FxDeclare(e,nv,who,tgt){
let t=Names.Of$2(e.Trans);
this.Log($s(this.Tag(e.Seat))+"傳出"+$s(t)+$s((e.Trans===Trans.Text?"："+$s(Names.Intel$1(e.Card)):e.Target>=0?"給"+$s(this.Tag(e.Target)):"")),Theme.Paper);
GamePage.Play1("傳出"+$s(t));
let h;
if(e.Seat===this.v.Me&&e.Card!=null&&$C.tryGet(this.handEl,e.Card.Id,{get v(){return h;},set v($){h=$;}},null)){GamePage.Hide(h);}
let a=e.Seat===this.v.Me?this.HandCenter():this.SeatPos(e.Seat),b=this.TransitPos(e.Seat);
let bub=this.Bubble(e.Seat,"傳出"+$s(t),e.Trans===Trans.Text?Theme.Of$1(e.Card):Theme.PanelHi,620);
let q=this.Put(CardArt.FrontOrBack(e.Card,84),a,0.5);
(await Anim.Run(420,((x)=>{
q.At(GamePage.Lerp(a,b,x));
q.Scale(0.5+0.5*x+Math.sin(x*3.1415926535897931)*0.35);
})));
if(e.Target>=0){(await this.Arrow(b,this.SeatPos(e.Target),Theme.Brass,520));}
(await bub);
}
 static async EchoBlack(){
(await Task.Delay(260));
GamePage.Play1("接收_黑");
}
 async FxReceive(e,who){
let passed=e.Flag&&this.v.Transit!=null,fromChaos=!passed;
let a=passed?this.TransitPos(this.v.Transit.At):e.Target>=0?this.SeatPos(e.Target):new Point(GamePage.CX,285),b=this.IntelPos(e.Seat);
this.Log($s(this.Tag(e.Seat))+"獲得"+$s(Names.Intel$1(e.Card))+"【"+$s(Names.Of$4(e.Card.Func))+"】",Theme.Glow$1(e.Card),true);
if(passed){
GamePage.Hide(this.transitEl);
GamePage.Hide(this.transitTag);
}
if(fromChaos){
this.chaosLeft=e.Target>=0?0:Math.max(0,this.chaosLeft-1);
for(let i=0;i<this.chaosLeft;i++){this.Put(CardArt.Back(84),GamePage.ChaosPos(i,Math.max(1,this.chaosLeft),0));}
let m=this.TransitPos(e.Seat);
(await this.Fly(CardArt.Back(84),a,m,380));
a=m;
}
let back=fromChaos||this.v.Transit.Card==null;
let f;
if(back){f=(await this.Flip(e.Card,a,84,1.9));}
else {
f=this.Put(CardArt.Front(e.Card,160),a,0.525).Inside();
(await Anim.Run(240,((x)=>f.Scale(Anim.Lerp(0.525,1,x)))));
}
GamePage.Play1("接收_"+$s(Names.Of(e.Card.Color)));
if(e.Card.Mixed){GamePage.EchoBlack();}
a=f.Pos;
let ring=this.Ring(a,Theme.Glow$1(e.Card),340,520);
(await this.Bubble(e.Seat,"獲得"+$s(Names.Intel$1(e.Card)),Theme.Of$1(e.Card),420));
(await ring);
(await Anim.Run(330,((x)=>{
f.At(GamePage.Lerp(a,b,x));
f.Scale(1-0.79*x);
})));
}
 async FxStamp(seat,word){
let el;
$C.tryGet(this.seatEl,seat,{get v(){return el;},set v($){el=$;}},null);
let s=this.Put(GamePage.Stamp(word),this.SeatPos(seat),3).Inside();
s.Rot((-10));
(await Anim.Run(260,((x)=>{
s.Scale(3-1.6*x);
s.Fade(x);
})));
if(el!=null){
let t=el.RenderTransform;
(await Anim.Run(420,((x)=>t.X=Math.sin(x*30)*14*(1-x)),false));
}
(await Anim.Wait(420));
}
 async FxDeath(e,nv,who){
this.Log($s(this.Tag(e.Seat))+$s((e.Role!==Role.None?"（"+$s(Names.Of$6(e.Role))+"）":""))+"死亡，"+$s((e.Factions[0]===Faction.None?"身份牌已被致命香水取走":"身份是"+$s(Names.Of$3(e.Factions[0])))),Theme.Bad,true);
GamePage.Play1("死亡");
let red=$init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;$o1.Fill=new RadialGradientBrush(Color.FromArgb(0,160,20,30),Color.FromArgb(190,150,16,26));});
this.fx.Children.Add(red);
let fade=Anim.Run(1500,((x)=>red.Opacity=Math.sin(x*3.1415926535897931)),false);
(await this.FxStamp(e.Seat,"死亡"));
let p=this.SeatPos(e.Seat),c=new Point(GamePage.CX,285);
let id=this.Put(CardArt.Identity(e.Factions[0],170),p,0.2);
(await Anim.Run(360,((x)=>{
id.At(GamePage.Lerp(p,c,x));
id.Scale(0.2+0.8*x);
})));
this.Put($init(new Border(),$o1=>{$o1.Child=Theme.Text($s(who)+"的身份",22,Theme.Paper,true);$o1.Background=Theme.Ink;$o1.CornerRadius=new CornerRadius(6);$o1.Padding=new Thickness(14,4,14,6);}),new Point(GamePage.CX,427));
(await fade);
if(e.Role!==Role.None){
let rc=this.Put(CardArt.RoleCard(e.Role,170),new Point(GamePage.CX+100,285),0.2);
(await Anim.Run(260,((x)=>{
id.At(new Point(GamePage.CX-95*x,285));
rc.Scale(0.2+0.8*x);
})));
}
(await Anim.Wait(900));
}
 static CY=285;
 static HandX=356;
 static get TW(){
return View.Table;
}
 static get CX(){
return GamePage.TW/2-5;
}
 static get HandW(){
return GamePage.TW-366;
}
 static get CardW(){
return Settings.UiSize===0?116:Settings.UiSize===2?140:128;
}
 static get HandY(){
return 850-GamePage.CardW*1.5-(Settings.UiSize===2?0:4);
}
 static get PromptY(){
return GamePage.HandY-64;
}
 static SeatTint(i){
return Theme.B(GamePage.Tints[i%GamePage.Tints.length]);
}
 seatLayer=new Canvas();
 midLayer=new Canvas();
 handLayer=new Canvas();
 uiLayer=new Canvas();
 fx=$init(new Canvas(),$o1=>{$o1.Width=1440;$o1.Height=860;$o1.HorizontalAlignment=HorizontalAlignment.Left;$o1.VerticalAlignment=VerticalAlignment.Top;$o1.IsHitTestVisible=false;});
 top=new Canvas();
 talk=$init(new Canvas(),$o1=>{$o1.IsHitTestVisible=false;});
 buttons=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;});
 prompt=Theme.Text("",20,Theme.Paper,true);
 clock=Theme.Text("",24,Theme.Brass,true);
 promptBar=null;
 pauseBar=null;
 takeOver=null;
 pauseText=Theme.Text("",24,Theme.Paper,true);
 log=new StackPanel();
 logView=null;
 turnText=Theme.Text("",22,Theme.Brass,true);
 timer=$init(new DispatcherTimer(),$o1=>{$o1.Interval=TimeSpan.FromMilliseconds(100);});
 lastTick=null;
 v=null;
 queue=[];
 pumping=false;
 closed=false;
 paused=false;
 stackTags=[];
 seatEl=new Map([]);
 stackEl=new Map([]);
 handEl=new Map([]);
 transitEl=null;
 preview=null;
 ask=null;
 selected=(-1);
 choosing=null;
 remain=0;
 lastBeep=0;
 alwaysPass=false;
 picks=[];
 panel=null;
 peek=false;
 notes=new Map([]);
 noteBox=null;
 table=$init(new Ellipse(),$o1=>{$o1.Height=400;$o1.Stroke=Theme.Line;$o1.StrokeThickness=2;$o1.Fill=Theme.B("#1B2E34");});
 sideBack=$init(new Rectangle(),$o1=>{$o1.Height=860;$o1.Fill=Theme.Ink;});
 passBox=null;
 six=null;
 Arrange(){
let side=View.Side,x=GamePage.TW+15,w=(side-45)/3;
this.Width=View.W;
this.Height=860;
this.table.Width=760+(GamePage.TW-GamePage.TW)*0.8;
Canvas.SetLeft(this.table,GamePage.CX-this.table.Width/2);
Canvas.SetTop(this.table,85);
this.promptBar.Width=GamePage.HandW;
Canvas.SetLeft(this.promptBar,356);
Canvas.SetTop(this.promptBar,GamePage.PromptY);
this.sideBack.Width=side;
Canvas.SetLeft(this.sideBack,GamePage.TW);
this.passBox.Width=side-30;
let col=View.Dual?(side-42)/2:side-30;
this.logView.Width=col;
Canvas.SetLeft(this.turnText,x+3);
Canvas.SetTop(this.turnText,18);
Canvas.SetLeft(this.logView,x+3);
Canvas.SetLeft(this.passBox,x);
Canvas.SetTop(this.passBox,680);
for(let i=0;i<6;i++){
this.six[i].Width=w;
Canvas.SetLeft(this.six[i],x+i%3*(w+7.5));
Canvas.SetTop(this.six[i],730+Math.trunc(i/3)*52);
}
Canvas.SetLeft(this.chat,View.Dual?x+col+12:x);
this.chat.Wide(col);
this.turnText.Width=side-(Session.Single?158:96);
Canvas.SetLeft(this.haltBtn,x+side-148);
Canvas.SetTop(this.haltBtn,18);
this.haltBar.Width=GamePage.TW;
Canvas.SetLeft(this.findBtn,x+side-86);
Canvas.SetTop(this.findBtn,18);
this.find.Width=col;
Canvas.SetLeft(this.find,x);
Canvas.SetTop(this.find,58);
this.PlaceLog();
this.fx.Width=this.pauseBar.Width=GamePage.TW;
if(this.setBox!=null){Canvas.SetLeft(this.setBox,GamePage.TW+11);}
if(this.over!=null){
if(this.redo!=null){
this.overPanel(this.redo());
}
return;
}
this.talk.Children.Clear();
}
 PlaceLog(){
let d=this.finding?38:0;
if(View.Dual){
this.logView.Height=612-d;
Canvas.SetTop(this.logView,60+d);
Canvas.SetTop(this.chat,58);
this.chat.Tall(612);
this.logView.ScrollToEnd();
return;
}
this.chat.Tall(220);
let h=this.chat.Open?378:562;
this.logView.Height=h-d;
Canvas.SetTop(this.logView,60+d);
Canvas.SetTop(this.chat,60+h+8);
this.logView.ScrollToEnd();
}
 redo=null;
 haltBtn=null;
 haltBar=$init(new Border(),$o1=>{$o1.Height=860;$o1.Background=Theme.B("#A80E141A");$o1.Visibility=Visibility.Collapsed;});
 halted=false;
 Halt(on){
if(on&&(this.v==null||this.v.Over)){return;}
this.halted=on;
this.haltBar.Visibility=on?Visibility.Visible:Visibility.Collapsed;
(this.haltBtn.Child).Text=on?"繼續":"暫停";
this.haltBtn.Background=on?Theme.Red:Theme.PanelHi;
Anim.Hold(on);
Session.Send($init(new Msg(),$o1=>{$o1.Kind="hold";$o1.Value=on?1:0;}));
}
 Dispose(){
Anim.Hold(false);
this.closed=true;
this.timer.Stop();
$evoff(App.Win,"PreviewKeyDown",$m(this,"Key"));
$evoff(Settings,"TextChanged",$m(this,"ApplyText"));
$evoff(View,"Changed",$m(this,"ApplyText"));
if(Session.Game==null||Session.Game===this){App.Win.SetDual(false);}
this.queue.length=0;
}
 PassToggle(){
let c=$init(new CheckBox(),$o1=>{$o1.Focusable=false;$o1.IsChecked=false;$o1.VerticalAlignment=VerticalAlignment.Center;$o1.VerticalContentAlignment=VerticalAlignment.Center;$o1.Margin=new Thickness(14,0,0,0);});
let t=Theme.Text("總是不回應",16,Theme.Dim,true);
t.Margin=new Thickness(6,0,0,0);
c.Content=t;
let b=$init(new Border(),$o1=>{$o1.Child=c;$o1.Width=270;$o1.Height=38;$o1.Background=Brushes.Transparent;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1);$o1.CornerRadius=new CornerRadius(6);});
$ev(c,"Click",((s,e)=>{
this.alwaysPass=c.IsChecked===true;
b.Background=this.alwaysPass?Theme.B("#B5552A"):Brushes.Transparent;
b.BorderBrush=this.alwaysPass?Theme.B("#FFB03A"):Theme.Line;
t.Foreground=this.alwaysPass?Theme.Paper:Theme.Dim;
t.Text=this.alwaysPass?"總是不回應：開啟中":"總是不回應";
if(this.alwaysPass&&this.ask!=null&&this.ask.Kind===AskKind.Respond){this.Reply(null,(-1));}
}));
return b;
}
 seatK=1;
 ApplyText(){
this.Arrange();
let lk=Math.min(1.5,Settings.TextScale*View.Ui);
this.log.LayoutTransform=new ScaleTransform(lk,lk);
if(this.shownRole!==Settings.LogRole){this.Relog();}
this.logView.ScrollToEnd();
if(this.v!=null&&!this.pumping&&this.panel==null){this.Render();}
else {if(this.v!=null&&!this.pumping){this.RefreshAsk();}}
this.StagePanel();
}
 static SeatScale(n){
return Math.min(Settings.TextScale*View.Ui,(n===7||n===9)&&GamePage.TW<1230?1.14:1.2);
}
 static FitSize(t,size,width,height){
let f=size*Settings.TextScale;
for(;f>11;f-=0.5){
t.FontSize=f;
t.LineHeight=f*1.36;
t.Measure(new Size(width,2000));
if(t.DesiredSize.Height<=height){break;}
}
return f;
}
 EditNote(seat){
this.CloseNote();
let old;
$C.tryGet(this.notes,seat,{get v(){return old;},set v($){old=$;}},null);
let box=MenuPage.Box((old??""),380);
box.MaxLength=30;
let save=(()=>{
let s=$T.String_Trim(box.Text);
if(s.length===0){this.notes.delete(seat);}
else {$ds(this.notes,seat,s);}
this.CloseNote();
this.Render();
});
let sp=$init(new StackPanel(),$o1=>{$o1.Margin=new Thickness(18,12,18,16);});
sp.Children.Add(Theme.Text("註記："+$s(this.SeatName(seat))+"（只有你看得到）",19,Theme.Brass,true));
box.Margin=new Thickness(0,8,0,8);
sp.Children.Add(box);
let q=$init(new WrapPanel(),$o1=>{$o1.Width=380;});
for(let s of $it(GamePage.QuickNotes)){
let k=s;
let b=Theme.Button(s,(()=>{
box.Text=k;
save();
}),null,15,NaN,34);
b.Padding=new Thickness(10,0,10,0);
b.Margin=new Thickness(0,0,6,6);
q.Children.Add(b);
}
sp.Children.Add(q);
let row=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;$o1.Margin=new Thickness(0,6,0,0);});
row.Children.Add(Theme.Button("確定",save,Theme.BrassDark,17,110,40));
let clr=Theme.Button("清除",(()=>{
box.Text="";
save();
}),null,17,90,40);
clr.Margin=new Thickness(8,0,0,0);
row.Children.Add(clr);
let no=Theme.Button("取消",$m(this,"CloseNote"),null,17,90,40);
no.Margin=new Thickness(8,0,0,0);
row.Children.Add(no);
sp.Children.Add(row);
let w=$init(new Border(),$o1=>{$o1.Child=sp;$o1.Width=420;$o1.Background=Theme.Ink;$o1.BorderBrush=Theme.Brass;$o1.BorderThickness=new Thickness(2);$o1.CornerRadius=new CornerRadius(10);});
$ev(box,"KeyDown",((s,e)=>{
if(e.Key===Key.Enter){
e.Handled=true;
save();
}
else {if(e.Key===Key.Escape){
e.Handled=true;
this.CloseNote();
}}
}));
let p=this.SeatPos(seat);
this.noteBox=Theme.At(w,Math.max(10,Math.min(GamePage.TW-430,p.X-210)),Math.max(10,Math.min(360,p.Y-60)),this.top);
$ev(box,"Loaded",((s,e)=>{
box.Focus();
box.SelectAll();
}));
}
 CloseNote(){
if(this.noteBox!=null){
this.top.Children.Remove(this.noteBox);
this.noteBox=null;
this.Focus();
}
}
 emoteMenu=null;
 said=new Map([]);
 lastSaid=null;
 CloseEmotes(){
if(this.emoteMenu!=null){
this.top.Children.Remove(this.emoteMenu);
this.emoteMenu=null;
}
}
 OpenEmotes(){
if(this.emoteMenu!=null){
this.CloseEmotes();
return;
}
if(this.v==null||!this.v.Started){return;}
let me=this.v.Seats[this.v.Me];
let sp=$init(new StackPanel(),$o1=>{$o1.Width=270;$o1.Margin=new Thickness(9,8,9,8);});
sp.Children.Add(Theme.Text("互動",20,Theme.Brass,true));
let note=Theme.Text(me.Role!==Role.None&&!me.RoleKnown?"你的角色還沒公開過，別人只會看到「神秘人」的台詞與聲音"+$s((Session.Single?"":"，你的電腦也會播神秘人的聲音")):"所有人都會看到並聽到",13.5,Theme.Dim);
note.Margin=new Thickness(0,0,0,4);
sp.Children.Add(note);
for(let i=0;i<Emotes.Names.length;i++){
let k=i;
let t=$init(new StackPanel(),$o1=>{$o1.VerticalAlignment=VerticalAlignment.Center;});
t.Children.Add(Theme.Text(Emotes.Names[i],18,Theme.Paper,true));
t.Children.Add(Theme.Text(Emotes.Text(me.Role,i),13.5,Theme.Dim));
let b=$init(new Border(),$o1=>{$o1.Child=t;$o1.MinHeight=54;$o1.Margin=new Thickness(0,5,0,0);$o1.Background=Theme.PanelHi;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1);$o1.CornerRadius=new CornerRadius(6);$o1.Padding=new Thickness(12,3,10,5);$o1.Cursor=Cursors.Hand;});
$ev(b,"MouseEnter",((s,e)=>b.BorderBrush=Theme.Brass));
$ev(b,"MouseLeave",((s,e)=>b.BorderBrush=Theme.Line));
$ev(b,"MouseLeftButtonUp",((s,e)=>{
e.Handled=true;
this.CloseEmotes();
if(($op("op_Subtraction",$T.DateTime.UtcNow,this.lastSaid)).TotalSeconds<1.5){return;}
this.lastSaid=$T.DateTime.UtcNow;
Session.Send($init(new Msg(),$o1=>{$o1.Kind="emote";$o1.Value=k;}));
}));
sp.Children.Add(b);
}
this.emoteMenu=Theme.At($init(new Border(),$o1=>{$o1.Child=sp;$o1.Background=Theme.Ink;$o1.BorderBrush=Theme.Brass;$o1.BorderThickness=new Thickness(2);$o1.CornerRadius=new CornerRadius(8);}),GamePage.TW+5,56,this.top);
}
 ShowEmote(seat,k){
if(this.closed||this.v==null||!this.v.Started||seat<0||seat>=this.v.Seats.length||k<0||k>=Emotes.Names.length){return;}
let r=this.v.Seats[seat].Role;
let text=Emotes.Text(r,k);
let hide=seat===this.v.Me&&!Session.Single&&!this.v.Seats[seat].RoleKnown;
Sound.Voice(Emotes.Voice(hide?Role.None:r,k));
this.Log($s(this.Tag(seat))+"：「"+$s(text)+"」",Theme.B("#8FD6B0"));
this.Balloon(seat,text,Theme.B("#2F7D5B"));
}
 async Balloon(seat,text,edge){
let old;
if($C.tryGet(this.said,seat,{get v(){return old;},set v($){old=$;}},null)){this.talk.Children.Remove(old);}
let t=Theme.Text(text,19*Math.min(1.25,Settings.TextScale),Theme.InkText,true);
t.MaxWidth=250;
t.TextAlignment=TextAlignment.Center;
let b=$init(new Border(),$o1=>{$o1.Child=t;$o1.Background=Theme.Paper;$o1.BorderBrush=edge;$o1.BorderThickness=new Thickness(3);$o1.CornerRadius=new CornerRadius(16);$o1.Padding=new Thickness(16,8,16,10);});
b.Measure(new Size(400,400));
let w=b.DesiredSize.Width,h=b.DesiredSize.Height;
let p=this.SeatPos(seat);
let x,y;
if(this.over!=null){
let cw=Math.min(140,(GamePage.TW-16)/this.v.Seats.length);
x=(GamePage.TW-this.v.Seats.length*cw)/2+(seat+0.5)*cw;
y=262-h/2;
}
else {if(seat===this.v.Me){
x=190;
y=588-h/2;
}
else {
x=p.X;
y=p.Y<130?p.Y+75*this.seatK+h/2-8:p.Y-75*this.seatK-h/2+12;
}}
x=Math.max(w/2+4,Math.min(GamePage.TW-4-w/2,x));
let q=new GamePage_Sprite(this.talk,b,new Point(x,y),0.4);
$ds(this.said,seat,b);
(await Anim.Run(170,((z)=>{
q.Scale(0.4+0.6*z);
q.Fade(z);
})));
(await Task.Delay(1900+text.length*110));
(await Anim.Run(220,((z)=>q.Fade(1-z))));
this.talk.Children.Remove(b);
}
 marks=new Map([]);
 MarkBox(seat){
let m;
let real=GamePage.Sure(seat,this.v);
let auto=real!==Faction.None,has=$C.tryGet(this.marks,seat,{get v(){return m;},set v($){m=$;}},0)&&!auto;
let g=$init(new Grid(),$o1=>{$o1.Tag="note";$o1.Width=38;$o1.Height=54;$o1.Background=Brushes.Transparent;$o1.Cursor=Cursors.Hand;});
if(has||auto){
let im=CardArt.Identity(auto?real:m,32);
im.HorizontalAlignment=HorizontalAlignment.Left;
im.VerticalAlignment=VerticalAlignment.Bottom;
g.Children.Add(im);
g.Children.Add($init(new Border(),$o1=>{$o1.Child=Theme.Text(auto?"確":"猜",12,Theme.InkText,true);$o1.Background=auto?Theme.Brass:Theme.Paper;$o1.CornerRadius=new CornerRadius(3);$o1.Padding=new Thickness(3,0,3,1);$o1.HorizontalAlignment=HorizontalAlignment.Right;$o1.VerticalAlignment=VerticalAlignment.Top;}));
}
else {
g.Children.Add($init(new Rectangle(),$o1=>{$o1.Width=32;$o1.Height=48;$o1.Stroke=Theme.Line;$o1.StrokeThickness=1.5;$o1.StrokeDashArray=$init(new DoubleCollection(),$o2=>{$o2.Add(3);$o2.Add(2);});$o1.RadiusX=4;$o1.RadiusY=4;$o1.HorizontalAlignment=HorizontalAlignment.Left;$o1.VerticalAlignment=VerticalAlignment.Bottom;}));
let t=Theme.Text("標記\n身份",11.5,Theme.Dim);
t.Margin=new Thickness(4,0,0,9);
t.VerticalAlignment=VerticalAlignment.Bottom;
g.Children.Add(t);
}
if(auto){
g.Cursor=Cursors.Arrow;
g.ToolTip="已經由試探或公開文件確定身份";
}
$ev(g,"MouseLeftButtonUp",((o,e)=>{
if(this.choosing!=null||auto){return;}
e.Handled=true;
Sound.Play("按鈕");
let n=has?m+1:0;
while(n<3&&this.v.Setup!=null&&this.v.Setup[n]===0){n++;}
if(n>2){this.marks.delete(seat);}
else {$ds(this.marks,seat,n);}
if(this.pumping){
let c=g.Parent;
let x=Canvas.GetLeft(g),y=Canvas.GetTop(g);
c.Children.Remove(g);
Theme.At(this.MarkBox(seat),x,y,c);
}
else {this.Render();}
}));
return g;
}
 codex=null;
 OpenCodex(){
if(this.codex!=null||this.ask!=null&&this.ask.Timeout>0&&!this.ask.Auto){return;}
this.codex=GamePage.Spread(new CodexPage($m(this,"CloseCodex")));
this.top.Children.Add(this.codex);
}
 static Spread(page){
return $init(new Grid(),$o1=>{$o1.Width=View.W;$o1.Height=860;$o1.Background=Theme.Felt;{let $p2=$o1.Children;$p2.Add(page);}});
}
 setBox=null;
 OpenSettings(){
if(this.setBox!=null){
this.uiLayer.Children.Remove(this.setBox);
this.setBox=null;
Settings.Save();
return;
}
let set=MenuPage.SettingsPanel();
set.LayoutTransform=new ScaleTransform(0.74,0.74);
this.setBox=$init(new Border(),$o1=>{$o1.Child=set;$o1.Width=278;$o1.Padding=new Thickness(11,12,6,12);$o1.Background=Theme.Panel;$o1.BorderBrush=Theme.Brass;$o1.BorderThickness=new Thickness(1.5);$o1.CornerRadius=new CornerRadius(8);});
this.setBox.Measure(new Size(278,400));
let h=this.setBox.DesiredSize.Height;
Theme.At(this.setBox,GamePage.TW+11,672-h,this.uiLayer);
}
 OpenProbes(){
if(this.codex!=null||this.v==null||this.ask!=null&&this.ask.Timeout>0&&!this.ask.Auto){return;}
let sp=$init(new StackPanel(),$o1=>{$o1.Width=520;$o1.Margin=new Thickness(26,18,26,22);});
let l=this.AllProbes();
sp.Children.Add(Theme.Text("試探與公開文件紀錄（"+l.length+" 筆）",30,Theme.Brass,true));
sp.Children.Add(Theme.Text("試探只有雙方看得到，【真相】看過的也會列出；公開文件的結果所有人都知道",16,Theme.Dim));
if(l.length===0){
let none=Theme.Text("目前還沒有任何線索",20,Theme.Paper);
none.Margin=new Thickness(0,24,0,0);
sp.Children.Add(none);
}
for(let k of $it(l)){sp.Children.Add(this.ProbeRow(k.Key,k.Value,520));}
let sv=$init(new ScrollViewer(),$o1=>{$o1.Content=sp;$o1.MaxHeight=700;$o1.VerticalScrollBarVisibility=ScrollBarVisibility.Auto;$o1.LayoutTransform=new ScaleTransform(Math.min(1.3,Settings.TextScale),Math.min(1.3,Settings.TextScale));});
sv.MaxHeight=690/Math.min(1.3,Settings.TextScale);
let box=$init(new Border(),$o1=>{$o1.Child=sv;$o1.Background=Theme.Ink;$o1.BorderBrush=Theme.Brass;$o1.BorderThickness=new Thickness(2);$o1.CornerRadius=new CornerRadius(10);$o1.HorizontalAlignment=HorizontalAlignment.Center;});
let col=$init(new StackPanel(),$o1=>{$o1.VerticalAlignment=VerticalAlignment.Center;$o1.HorizontalAlignment=HorizontalAlignment.Center;});
col.Children.Add(box);
let x=Theme.Button("關閉",$m(this,"CloseCodex"),null,19,160,48);
x.Margin=new Thickness(0,12,0,0);
x.HorizontalAlignment=HorizontalAlignment.Center;
col.Children.Add(x);
let g=$init(new Grid(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;$o1.Background=Theme.B("#D00E141A");});
g.Children.Add(col);
this.codex=g;
this.top.Children.Add(g);
}
 AllProbes(){
return $L.ToList($L.OrderByDescending($L.SelectMany(this.v.Seats,((s,i)=>$L.Select(((s.Probes??[])),((p)=>({Key:i,Value:p}))))),((k)=>k.Value.No)));
}
 OpenHelp(){
if(this.codex!=null||this.ask!=null&&this.ask.Timeout>0&&!this.ask.Auto){return;}
let f=this.v!=null&&this.v.Stack.length>0?this.v.Stack[this.v.Stack.length-1].Func:Func.None;
let card=f!==Func.None&&f!==Func.Return;
this.codex=GamePage.Spread(card?new HelpPage($m(this,"CloseCodex"),3,f):new HelpPage($m(this,"CloseCodex")));
this.top.Children.Add(this.codex);
}
 CloseCodex(){
if(this.codex!=null){
this.top.Children.Remove(this.codex);
this.codex=null;
this.Focus();
}
}
 async Leave(){
if(this.v!=null&&!this.v.Over&&!(await $ask(Session.IsHost&&!Session.Single?"你是房主，離開會結束所有人的遊戲。確定離開？":"確定離開這場遊戲？","離開遊戲"))){return;}
Anim.Hold(false);
Session.Leave();
App.Win.Depart((()=>{
if(Session.Game==null&&Session.Lobby==null){App.Win.Show(new MenuPage(null));}
}));
}
 On(m){
switch(m.Kind){
case "pause":
this.SetPause(m.Value===1,$s(m.Text)+" 斷線了，遊戲暫停\n等待重新連線…"+$s((Session.IsHost?"":"\n房主可以讓電腦暫時接手")),Session.IsHost);
return;
case "emote":
this.ShowEmote(m.Seat,m.Value);
return;
case "info":
this.Log(m.Text,Theme.Brass,true);
return;
case "waiting":
this.held=m.Value>0?m:null;
if(this.ask==null&&!this.pumping){this.RefreshAsk();}
return;
case "offline":
this.SetPause(true,"與主機的連線中斷\n正在自動重新連線…");
return;
}
if(m.Kind==="resync"){
this.queue.length=0;
this.SetPause(false,"");
}
this.queue.push(m);
if(!this.pumping){this.Pump();}
}
 async Pump(){
this.pumping=true;
try{
while(this.queue.length>0&&!this.closed){
let m=this.queue.shift();
if(m.Kind==="event"){
this.held=null;
this.CloseAsk();
if(m.Event.Type===Ev.GameOver){
this.CloseCodex();
Stats.Record(m.Event,m.View);
}
if(this.v==null){
this.v=m.View;
this.Render();
}
let before=GamePage.Held(this.v);
try{
(await this.Play(m.Event,m.View));
}catch($e){{let ex=$e;App.Log(ex);}}finally{
this.fx.Children.Clear();
}
if(this.closed){return;}
this.v=m.View;
this.Render();
this.Tally(before,GamePage.Held(this.v));
this.Prepare();
Session.Send($init(new Msg(),$o1=>{$o1.Kind="ack";$o1.Seq=m.Seq;}));
}
else {if(m.Kind==="resync"){
this.CloseAsk();
this.v=m.View;
this.fx.Children.Clear();
this.Render();
}
else {if(m.Kind==="askdone"){
if(this.ask!=null&&this.ask.Id===m.Value){this.CloseAsk();}
}
else {if(m.Kind==="ask"){
if(this.v!=null){(await this.OpenAsk(m.Ask));}
}}}}
}
}finally{
this.pumping=false;
}
}
 SetPause(on,text,canTakeOver=false){
if(on){this.CloseCodex();}
this.takeOver.Visibility=canTakeOver?Visibility.Visible:Visibility.Collapsed;
this.paused=on;
this.pauseText.Text=text;
this.pauseBar.Visibility=on?Visibility.Visible:Visibility.Collapsed;
}
 async OpenAsk(q){
Session.Send($init(new Msg(),$o1=>{$o1.Kind="shown";$o1.Value=q.Id;}));
if(q.Kind===AskKind.Respond){
if(q.Options.length===0&&Settings.AutoSkip||this.alwaysPass){
if(!Session.Single){(await Task.Delay(700+new Random().Next(1500)));}
Session.Send($init(new Msg(),$o1=>{$o1.Kind="answer";$o1.Answer=$init(new Answer(),$o2=>{$o2.AskId=q.Id;$o2.OptionId=(-1);});}));
return;
}
}
if(q.Kind===AskKind.Pick&&this.burnCard>=0&&q.Text==="選擇要燒毀的情報"){
let k=q.Cards.findIndex(((c)=>c.Id===this.burnCard));
this.burnCard=(-1);
if(k>=0){
Session.Send($init(new Msg(),$o1=>{$o1.Kind="answer";$o1.Answer=$init(new Answer(),$o2=>{$o2.AskId=q.Id;$o2.OptionId=(-1);$o2.Picks=[q.Options[k].Id];});}));
return;
}
}
this.CloseCodex();
this.ask=q;
this.selected=(-1);
this.listing=false;
this.picks.length=0;
this.choosing=q.Kind===AskKind.Target?q.Options[0]:null;
this.remain=q.Timeout;
this.lastBeep=99;
Sound.Play(q.Kind===AskKind.Main?"輪到你":"需要回應");
this.RefreshAsk();
}
 held=null;
 CloseAsk(){
if(this.ask==null){return;}
this.ask=null;
this.selected=(-1);
this.choosing=null;
this.picks.length=0;
this.RefreshAsk();
}
 Reply(o,target){
if(this.ask==null){return;}
Session.Send($init(new Msg(),$o1=>{$o1.Kind="answer";$o1.Answer=$init(new Answer(),$o2=>{$o2.AskId=this.ask.Id;$o2.OptionId=o==null?(-1):o.Id;$o2.Target=target;});}));
this.CloseAsk();
}
 Choose(o){
if(o.Targets==null){
this.Reply(o,(-1));
return;
}
if(o.Func===Func.Expose&&o.Targets.length===1){
this.Reply(o,o.Targets[0]);
return;
}
this.choosing=o;
this.RefreshAsk();
}
 TickClock(){
let now=$T.DateTime.UtcNow;
let dt=($op("op_Subtraction",now,this.lastTick)).TotalSeconds;
this.lastTick=now;
if(this.ask==null||this.ask.Timeout<=0||this.paused||this.halted){return;}
this.remain-=dt;
let s=Math.max(0,Math.trunc(Math.ceil(this.remain)));
this.clock.Text=$T.Int32_ToString(s);
if(this.turnClock!=null&&this.ask.Auto&&this.v!=null&&this.v.Turn===this.v.Me){
this.turnClock.Text="剩下 "+s+" 秒";
this.turnClock.Foreground=s<=10?Theme.Bad:Theme.Dim;
}
this.clock.Foreground=s<=3?Theme.Bad:Theme.Brass;
if(s<=3&&s>0&&s<this.lastBeep){
this.lastBeep=s;
Sound.Play("倒數");
}
if(this.remain>0){return;}
if(this.ask.Auto){
this.Log(this.v!=null&&this.v.Turn===this.v.Me&&this.v.Started?"時間到，這回合剩下的動作由電腦完成":"時間到，由電腦代為決定",Theme.Brass);
this.CloseAsk();
}
else {this.Reply(null,(-1));}
}
 Key(s,e){
if(this.ask==null||this.halted||this.noteBox!=null||this.chat.Typing||this.find.IsKeyboardFocused){return;}
if(e.Key===GamePage.Key_Esc){
if(this.ask.Kind===AskKind.Target){return;}
this.selected=(-1);
this.choosing=null;
this.RefreshAsk();
}
else {if(e.Key===Key.Space&&this.ask.Kind===AskKind.Respond){
this.Reply(null,(-1));
e.Handled=true;
}}
}
 static Key_Esc=13;
 AddButton(s,a,bg=null){
let b=Theme.Button(s,a,bg,17,NaN,42);
b.Padding=new Thickness(14,0,14,0);
b.Margin=new Thickness(0,0,8,0);
b.VerticalAlignment=VerticalAlignment.Center;
this.buttons.Children.Add(b);
}
 RefreshAsk(){
this.buttons.Children.Clear();
this.clock.Text=this.ask!=null&&this.ask.Timeout>0?$T.Double_ToString(Math.ceil(this.remain)):"";
if(this.panel!=null){
this.top.Children.Remove(this.panel);
this.panel=null;
}
this.promptBar.BorderBrush=this.ask!=null?Theme.Brass:Theme.Line;
this.prompt.Foreground=this.ask!=null?Theme.Paper:Theme.Dim;
this.HidePreview();
this.RenderHand();
this.MarkTargets();
if(this.ask==null){
this.prompt.Text=this.Waiting();
if(this.held!=null){
this.prompt.Text="正在等"+$s(this.held.Text)+"（"+this.held.Value+" 秒）";
if(Session.IsHost&&this.held.Value2===1){this.AddButton("請電腦代為決定",(()=>{
this.held=null;
Session.Send($init(new Msg(),$o1=>{$o1.Kind="nudge";}));
this.RefreshAsk();
}),Theme.BrassDark);}
}
}
else {this.FillAsk();}
if(this.panel==null||this.ask.Kind===AskKind.Role){this.peek=false;}
else {
if(this.peek){
this.panel.Visibility=Visibility.Collapsed;
this.prompt.Text="正在查看牌桌";
}
this.AddButton(this.peek?"回到選擇":"查看牌桌",(()=>{
this.peek=!this.peek;
this.RefreshAsk();
}),this.peek?Theme.Red:Theme.B("#4A5F8C"));
}
Theme.Colour(this.prompt,this.prompt.Text);
this.buttons.LayoutTransform=Transform.Identity;
this.buttons.Measure(new Size(2000,100));
let bw=this.buttons.DesiredSize.Width,bk=Math.max(1,Math.min(Math.min(Settings.TextScale,1.2),bw>0?520/bw:1));
this.buttons.LayoutTransform=new ScaleTransform(bk,bk);
GamePage.FitSize(this.prompt,19,GamePage.HandW-32-bw*bk-(this.clock.Text.length>0?50:20),52);
}
 FillAsk(){
if(this.choosing!=null){
let send=this.choosing.Kind===OptKind.Send;
this.prompt.Text=this.ask.Kind===AskKind.Target?this.Said(this.ask.Text):send?"點選直達的對象":this.choosing.Kind===OptKind.Skill&&this.choosing.Func!==Func.Expose?"點選【"+$s(Names.Of$5(this.choosing.Skill))+"】"+$s((this.choosing.Func===Func.None?"":"（"+$s(Names.Of$4(this.choosing.Func))+"）"))+"的目標玩家":this.choosing.Func===Func.Expose?"點選要識破的那張牌":this.choosing.Func===Func.Burn?"點選要燒毀誰面前的黑色假情報":"點選【"+$s(Names.Of$4(this.choosing.Func))+"】的目標玩家";
if(this.BurnChoosing){
this.prompt.Text="點選要燒毀的情報";
this.panel=Theme.At(this.BurnPanel(),0,0,this.top);
}
if(this.ask.Kind!==AskKind.Target){this.AddButton("取消",(()=>{
this.choosing=null;
this.RefreshAsk();
}));}
return;
}
let mine=$L.ToList($L.Where(this.ask.Options,((o)=>this.selected>0&&o.CardId===this.selected)));
switch(this.ask.Kind){
case AskKind.Main:
this.prompt.Text=mine.length>0&&!this.v.Sent&&this.v.Hand.length===1&&$L.Any(mine,((o)=>o.Kind===OptKind.Play))?"最後一張手牌：打出後可能沒有情報可傳，會輸掉":mine.length>0?"要怎麼使用這張牌？":this.v.Sent?"情報已傳出，可以繼續出牌或結束回合":this.v.Hand.length===0?"你沒有手牌可以傳出情報":"你的回合：點選手牌，出牌或傳出情報";
break;
case AskKind.Respond:
this.prompt.Text=this.ask.Options.length===0?$s(this.RespondText())+"（沒有可用的牌）":mine.length>0?"使用這張牌回應？":this.RespondText();
break;
case AskKind.Receive:
this.prompt.Text="要接收"+$s(this.NameOf(this.v.Transit.Sender))+"傳出的"+$s(Names.Of$2(this.v.Transit.Trans))+"嗎？";
break;
case AskKind.Role:
this.prompt.Text="選擇你的角色";
this.panel=Theme.At(this.RolePanel(),0,0,this.top);
return;
case AskKind.Pick:
this.prompt.Text=this.Said(this.ask.Text);
if(!this.PickFromHand){this.panel=Theme.At($T.String_Contains(this.ask.Text,"燒毀")&&$L.All(this.ask.Options,((o)=>o.Owner>=0))?this.BurnPanel():this.PickPanel(),0,0,this.top);}
this.AddButton(this.ask.Max===0?"看完了":this.ask.Max>1?"確定（"+this.picks.length+"/"+this.ask.Max+"）":"確定",(()=>{
if(this.picks.length>=this.ask.Min){this.ReplyPicks();}
}),this.picks.length>=this.ask.Min?Theme.BrassDark:null);
return;
case AskKind.Choice:
this.prompt.Text=this.Said(this.ask.Text);
for(let o of $it(this.ask.Options)){
let k=o;
this.AddButton(k.Text,(()=>this.Reply(k,(-1))),Theme.BrassDark);
}
return;
default:
this.prompt.Text=(this.Said(this.ask.Text)??"");
break;
}
for(let o of $it(mine)){
let k=o;
let c=$L.First(this.v.Hand,((x)=>x.Id===o.CardId));
if(k.Kind===OptKind.Send){this.AddButton(k.Skill!==Skill.None?"限定【"+$s(Names.Of$5(k.Skill))+"】：直達":"傳出情報（"+$s(Names.Of$2(c.Trans))+"）",(()=>this.Choose(k)),k.Skill!==Skill.None?GamePage.LimitButton:Theme.Of$1(c));}
else {this.AddButton(k.Skill!==Skill.None?$s((k.Skill===Skill.BianZhuang?"限定【變裝】":Names.Of$5(k.Skill)))+"：當作鎖定":"使用【"+$s(Names.Of$4(k.Func))+"】",(()=>this.Choose(k)),k.Skill===Skill.BianZhuang?GamePage.LimitButton:Theme.BrassDark);}
}
if(mine.length>0){
this.AddButton("取消",(()=>{
this.selected=(-1);
this.RefreshAsk();
}));
return;
}
if(this.listing){
this.prompt.Text="急中生智：當作哪一種牌？";
for(let o of $it($L.Where(this.ask.Options,((x)=>x.Skill===Skill.JiZhi)))){
let k=o;
this.AddButton(Names.Of$4(k.Func),(()=>this.Choose(k)),GamePage.LimitButton);
}
this.AddButton("取消",(()=>{
this.listing=false;
this.RefreshAsk();
}));
return;
}
if($L.Any(this.ask.Options,((x)=>x.Skill===Skill.JiZhi&&x.Kind===OptKind.Skill))){this.AddButton("限定【急中生智】",(()=>{
this.listing=true;
this.RefreshAsk();
}),GamePage.LimitButton);}
for(let o of $it($L.Where(this.ask.Options,((x)=>x.Kind===OptKind.Skill&&x.Skill!==Skill.JiZhi)))){
let k=o;
let lim=Roles.IsLimit(k.Skill);
this.AddButton($s((lim?"限定【":"技能【"))+$s(Names.Of$5(k.Skill))+"】",(()=>this.Choose(k)),lim?GamePage.LimitButton:Theme.B("#6A4A8C"));
}
if(this.ask.Kind===AskKind.Respond){this.AddButton("不回應",(()=>this.Reply(null,(-1))),Theme.BrassDark);}
for(let o of $it($L.Where(this.ask.Options,((x)=>x.Kind===OptKind.EndTurn||x.Kind===OptKind.Yes||x.Kind===OptKind.No)))){
let k=o;
let yes="接收",no="不接收";
if(this.ask.Kind===AskKind.Mulligan){
yes="更換手牌";
no="保留手牌";
}
if(this.ask.Kind===AskKind.Skill){
yes=this.ask.Skill===Skill.ChengFu?"是":"發動";
no=this.ask.Skill===Skill.ChengFu?"否，改為宣稱":"不發動";
if(this.ask.Skill===Skill.None&&this.ask.About>=0){
yes="加入";
no="不加入";
}
if($T.String_StartsWith(((this.ask.Text??"")),"猜中")){
yes="公開，抽 1 張";
no="不公開";
}
}
this.AddButton(k.Kind===OptKind.EndTurn?(this.v.Sent?"結束回合":"放棄（輸掉）"):k.Kind===OptKind.Yes?yes:no,(()=>this.Reply(k,(-1))),k.Kind===OptKind.No?null:Theme.BrassDark);
}
}
 listing=false;
 get PickFromHand(){
return this.ask!=null&&this.ask.Kind===AskKind.Pick&&$L.All(this.ask.Options,((o)=>$L.Any(this.v.Hand,((c)=>c.Id===o.CardId))));
}
 TogglePick(id){
if(this.ask.Max===0){return;}
if(!$C.remove(this.picks,id)){
if(this.picks.length>=this.ask.Max){
if(this.ask.Max>1){return;}
this.picks.length=0;
}
this.picks.push(id);
}
Sound.Play("按鈕");
this.RefreshAsk();
}
 ReplyPicks(){
Session.Send($init(new Msg(),$o1=>{$o1.Kind="answer";$o1.Answer=$init(new Answer(),$o2=>{$o2.AskId=this.ask.Id;$o2.OptionId=(-1);$o2.Picks=$L.ToList(this.picks);});}));
this.CloseAsk();
}
 RolePanel(){
let g=$init(new Canvas(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;$o1.Background=Theme.B("#F00E141A");});
Theme.At(Theme.Center(Theme.Text(this.ask.Text,42,Theme.Paper,true),GamePage.TW),0,18,g);
let roles=$L.ToList($L.Where(this.ask.Options,((o)=>o.Role!==Role.None)));
let dice=$L.FirstOrDefault(this.ask.Options,((o)=>o.Role===Role.None));
let w=roles.length>2?364:490,step=w+(roles.length>2?12:40),x0=(GamePage.TW-roles.length*step+step-w)/2,pw=roles.length>2?186:210,ty=pw*1.5+26;
for(let i=0;i<roles.length;i++){
let o=roles[i];
let role=Roles.Get(o.Role);
let b=$init(new Canvas(),$o1=>{$o1.Width=w;$o1.Height=670;$o1.Background=Theme.Panel;});
Theme.At(CardArt.RoleCard(o.Role,pw),(w-pw)/2,14,b);
Theme.At(GamePage.RoleTextFit(role,w-36,17,592-ty),18,ty,b);
Theme.At(Theme.Button("選擇"+$s(role.Name),(()=>this.Reply(o,(-1))),Theme.Red,22,w-36,54),18,602,b);
Theme.At(b,x0+i*step,88,g);
}
if(dice!=null){Theme.At(Theme.Button("重骰："+roles.length+" 張全部更換（只有一次，不能反悔）",(()=>this.Reply(dice,(-1))),Theme.BrassDark,21,560,58),290,780,g);}
return g;
}
 static RoleText(r,width,size,spent=null){
let p=$init(new StackPanel(),$o1=>{$o1.Width=width;});
p.Children.Add(Theme.Text($s(r.Name)+"　"+$s((r.Sex===Gender.Male?"男":r.Sex===Gender.Female?"女":"雙性"))+"・"+$s((r.Hidden?"潛伏角色（開局蓋伏）":"公開角色")),size+3,Theme.Brass,true));
let s=$init(new StackPanel(),$o1=>{$o1.Margin=new Thickness(0,6,0,8);});
p.Children.Add(s);
for(let line of $it($T.String_Split(r.Skills,["\n"]))){
let limit=$T.String_Contains(line,"（限定）：");
let colon=$T.String_IndexOf(line,"：");
let head=$T.String_Substring(line,0,colon),name=$T.String_Replace(head,"（限定）","");
let used=spent==null?Skill.None:($L.FirstOrDefault(spent,((k)=>Names.Of$5(k)===name))??0);
let t=Theme.Text("",size,used!==Skill.None?GamePage.GoneText:Theme.Paper);
let title=$init(new Run(name),$o1=>{$o1.FontWeight=FontWeights.Bold;});
if(used===Skill.None){title.Foreground=limit?GamePage.LimitText:$L.Any(Roles.Active,((k)=>Names.Of$5(k)===name))?GamePage.ActiveText:GamePage.AutoText;}
else {if(GamePage.Gone(used)){title.TextDecorations=TextDecorations.Strikethrough;}}
t.Inlines.Add(title);
if(used===Skill.None){Theme.Add(t,$T.String_Substring(line,name.length));}
else {
t.Inlines.Add(new Run($T.String_Substring(line,name.length)));
t.Inlines.Add($init(new Run(GamePage.Gone(used)?"【本局不能再用】":"【"+$s(GamePage.SpentNote(used))+"】"),$o1=>{$o1.Foreground=Theme.Paper;}));
}
t.LineHeight=size*1.42;
s.Children.Add(t);
}
let m=Theme.Text("機密任務（只有醬油適用）："+$s(r.Mission),size,Theme.Dim);
m.LineHeight=size*1.42;
p.Children.Add(m);
return p;
}
 static Gone(k){
return k!==Skill.None&&(Roles.IsLimit(k)||k===Skill.AiQing||k===Skill.JiuMei);
}
 static SpentNote(k){
return $L.Contains(Roles.TurnSkills,k)?"本回合已發動":k===Skill.ZaiHou?"翻開身份牌的效果已用過":k===Skill.ShengDong?"已發動，角色翻開後才能再用":"已發動，角色蓋伏後才能再用";
}
 static RoleTextFit(r,width,size,height){
for(let f=size*Settings.TextScale;;f-=0.5){
let p=GamePage.RoleText(r,width,f);
p.Measure(new Size(width,4000));
if(p.DesiredSize.Height<=height||f<=12){return p;}
}
}
 PickPanel(){
let g=$init(new Canvas(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=588;$o1.Background=Theme.B("#E60E141A");});
Theme.At(Theme.Center(Theme.Text(this.Said(this.ask.Text),26,Theme.Paper,true),GamePage.TW),0,58,g);
let n=this.ask.Options.length,cols=n<=8?n:n<=24?12:n<=39?13:17,rows=Math.trunc((n+cols-1)/Math.max(1,cols));
let w=Math.min(150,Math.min(1090/cols-8,(rows===1?300:458/rows-8)/1.5)),step=w+8,y0=rows===1?180:112;
for(let i=0;i<n;i++){
let r=Math.trunc(i/cols),inRow=Math.min(cols,n-r*cols);
let x=(GamePage.TW-inRow*step+8)/2+(i%cols)*step,y=y0+r*(w*1.5+8);
let o=this.ask.Options[i];
let c=this.ask.Cards[i];
let on=$C.has(this.picks,o.Id);
let c1=$init(new Grid(),$o1=>{$o1.Cursor=Cursors.Hand;});
c1.Children.Add(CardArt.Front(c,w));
c1.Children.Add($init(new Border(),$o1=>{$o1.BorderBrush=on?Theme.Brass:Brushes.Transparent;$o1.BorderThickness=new Thickness(Math.max(4,w*0.04));$o1.CornerRadius=new CornerRadius(8);}));
$ev(c1,"MouseLeftButtonUp",((s,e)=>this.TogglePick(o.Id)));
this.Hover(c1,c);
Theme.At(c1,x,on&&rows===1?y-15:y,g);
if(rows>1){continue;}
let own=$L.Any(this.v.Hand,((h)=>h.Id===c.Id))?"手牌":o.Owner>=0?$s(this.NameOf(o.Owner))+$s((this.ask.Skill===Skill.HouZhuo||this.ask.Skill===Skill.BuShu||this.ask.Skill===Skill.YangMou||this.ask.Skill===Skill.SouQu?"的手牌":"面前")):"";
Theme.At(Theme.Center(Theme.Text(own,16,Theme.Dim,true),w),x,y+6+w*1.5,g);
}
return g;
}
 get BurnChoosing(){
return this.choosing!=null&&(this.choosing.Kind===OptKind.Play||this.choosing.Kind===OptKind.Skill)&&this.choosing.Func===Func.Burn;
}
 burnCard=(-1);
 BurnPanel(){
let g=$init(new Canvas(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=588;$o1.Background=Theme.B("#F20E141A");});
let play=this.BurnChoosing;
let all=play?$L.ToList($L.SelectMany(this.choosing.Targets,((s)=>$L.Select($L.Where(this.v.Seats[s].Intel,((c)=>c.Has(CardColor.Black))),((c)=>({Seat:s,Card:c,Id:(-1)})))))):$L.ToList($L.Select(this.ask.Options,((o,i)=>({Seat:o.Owner,Card:this.ask.Cards[i],Id:o.Id}))));
let groups=$L.ToList($L.OrderBy($L.GroupBy(all,((x)=>x.Seat)),((x)=>(x.Key-this.v.Me+this.v.Seats.length)%this.v.Seats.length)));
Theme.At(Theme.Center(Theme.Text(play?"選擇要燒毀的情報":this.Said(this.ask.Text),28,Theme.Paper,true),GamePage.TW),0,20,g);
Theme.At(Theme.Center(Theme.Text(play?"點一張牌就會對那位玩家使用【燒毀】":this.ask.Max>1?"點選要燒毀的牌，已選 "+this.picks.length+"／"+this.ask.Max+" 張":"點選後按「確定」",16,Theme.Dim),GamePage.TW),0,60,g);
let pad=12,gap=16,top0=92,room=486;
let head=this.v.UseRoles?64:40;
let w=0;
let cut=null;
for(let rows=1;rows<=Math.min(3,groups.length);rows++){
let c=[];
let at=0;
for(let r=0;r<rows;r++){
let n=Math.trunc((groups.length-at+rows-r-1)/(rows-r));
c.push(n);
at+=n;
}
let best=Math.min(200,((486-16*(rows-1))/rows-head-12)/1.5);
at=0;
for(let n of $it(c)){
let k=$L.Sum($L.Take($L.Skip(groups,at),n),((x)=>$L.Count(x)));
best=Math.min(best,(GamePage.TW-32-16*(n-1)-n*2*12-8*(k-n))/k);
at+=n;
}
if(best>w){
w=best;
cut=c;
}
}
let gh=head+w*1.5+12,y=92+(486-cut.length*gh-(cut.length-1)*16)/2;
let from=0;
for(let n of $it(cut)){
let row=$L.ToList($L.Take($L.Skip(groups,from),n));
from+=n;
let width=((k)=>Math.max(150,24+k*w+8*(k-1)));
let x=(GamePage.TW-$L.Sum(row,((q)=>width($L.Count(q))))-16*(n-1))/2;
for(let q of $it(row)){
let seat=q.Key,k=$L.Count(q);
let gw=width(k);
let s=this.v.Seats[seat];
Theme.At($init(new Border(),$o1=>{$o1.Width=gw;$o1.Height=gh;$o1.Background=Theme.Panel;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1.5);$o1.CornerRadius=new CornerRadius(10);}),x,y,g);
let name=Theme.Text(seat===this.v.Me?"你":s.Name,19,Theme.Paper,true);
name.TextTrimming=TextTrimming.CharacterEllipsis;
name.TextWrapping=TextWrapping.NoWrap;
name.MaxWidth=gw-24-62;
Theme.At(name,x+12,y+8,g);
if(this.v.UseRoles){
let ro=Theme.Text(s.Role===Role.None?"角色未公開":Names.Of$6(s.Role),16,s.Role===Role.None?Theme.Dim:Theme.Brass,true);
ro.TextWrapping=TextWrapping.NoWrap;
Theme.At(ro,x+12,y+34,g);
}
let tally=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;$o1.Width=62;});
for(let col of $it([CardColor.Red,CardColor.Blue,CardColor.Black])){
let b=Theme.Center(Theme.Text($T.Int32_ToString($L.Count(s.Intel,((c)=>c.Has(col)))),13,Brushes.White,true),18);
tally.Children.Add($init(new Border(),$o1=>{$o1.Child=b;$o1.Width=18;$o1.Height=20;$o1.Margin=new Thickness(0,0,2,0);$o1.CornerRadius=new CornerRadius(4);$o1.Background=Theme.B(col===CardColor.Red?"#B8313A":col===CardColor.Blue?"#2A62A8":"#05080A");$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1);}));
}
Theme.At(tally,x+gw-12-60,y+10,g);
let cx=x+(gw-k*w-8*(k-1))/2;
for(let it of $it(q)){
let i=it;
let on=!play&&$C.has(this.picks,i.Id);
let c1=$init(new Grid(),$o1=>{$o1.Cursor=Cursors.Hand;});
c1.Children.Add(CardArt.Front(i.Card,w));
let edge=$init(new Border(),$o1=>{$o1.BorderBrush=on?Theme.Brass:Brushes.Transparent;$o1.BorderThickness=new Thickness(Math.max(4,w*0.035));$o1.CornerRadius=new CornerRadius(8);});
c1.Children.Add(edge);
if(on){c1.Children.Add($init(new Border(),$o1=>{$o1.Child=Theme.Text("燒毀",Math.max(14,w*0.13),Theme.InkText,true);$o1.Background=Theme.Brass;$o1.CornerRadius=new CornerRadius(5);$o1.Padding=new Thickness(10,2,10,3);$o1.HorizontalAlignment=HorizontalAlignment.Center;$o1.VerticalAlignment=VerticalAlignment.Center;}));}
$ev(c1,"MouseEnter",((o,e)=>edge.BorderBrush=Theme.Brass));
$ev(c1,"MouseLeave",((o,e)=>edge.BorderBrush=on?Theme.Brass:Brushes.Transparent));
$ev(c1,"MouseLeftButtonUp",((o,e)=>{
e.Handled=true;
if(!play){
this.TogglePick(i.Id);
return;
}
if(!this.BurnChoosing){return;}
this.burnCard=i.Card.Id;
this.Reply(this.choosing,seat);
}));
Theme.At(c1,cx,y+head,g);
cx+=w+8;
}
x+=gw+16;
}
y+=gh+16;
}
return g;
}
 RespondText(){
if(this.v.Stack.length>0){
let s=this.v.Stack[this.v.Stack.length-1];
let h=this.ExposeHit(s);
return $s(this.NameOf(s.Seat))+$s((h==null?"":"對"+$s(this.NameOf(h.Seat))+"的【"+$s(GamePage.StackName(h))+"】"))+"使用了【"+$s(GamePage.StackName(s))+"】，要回應嗎？";
}
if(this.v.Transit==null){return this.v.Sent?$s(this.NameOf(this.v.Turn))+"的回合要結束了，要使用卡牌或技能嗎？":"要回應嗎？";}
return this.v.Transit.Back?(this.ask.AtMe?"你傳出的情報回到你面前，必須接收。要先使用技能嗎？":$s(this.NameOf(this.v.Transit.Sender))+"傳出的情報回到自己面前，要回應嗎？"):this.ask.AtMe?$s(this.NameOf(this.v.Transit.Sender))+"傳出的情報到了你面前，要使用功能牌嗎？":this.v.Transit.Passing&&this.v.Transit.At!==this.v.Transit.Sender?"情報要傳給"+$s(this.NameOf(this.NextStop()))+"了，要回應嗎？":this.v.Transit.At===this.v.Transit.Sender?$s(this.NameOf(this.v.Transit.Sender))+"宣告傳遞"+$s(Names.Of$2(this.v.Transit.Trans))+"，要回應嗎？":"情報到了"+$s(this.NameOf(this.v.Transit.At))+"面前，要回應嗎？";
}
 NextStop(){
let t=this.v.Transit;
if(t.Bound>=0){return t.Bound;}
if(t.Trans===Trans.Direct){return t.Target;}
let s=t.At,n=this.v.Seats.length;
do {s=(s+t.Dir+n)%n;} while(s!==t.Sender&&(!this.v.Seats[s].Alive||this.v.Seats[s].Lured));
return s;
}
 Waiting(){
if(this.v==null||!this.v.Started){return "等待其他玩家…";}
if(this.v.Over){return "遊戲結束";}
if(!this.v.Seats[this.v.Me].Alive){return "你已出局，觀看中";}
return this.v.Transit!=null||this.v.Stack.length>0?"等待其他玩家…":this.v.Turn===this.v.Me?"":"等待"+$s(this.NameOf(this.v.Turn))+"行動…";
}
 NameOf(s){
return s<0||s>=this.v.Seats.length?"":s===this.v.Me?"你":this.SeatName(s);
}
 SeatName(s){
let q=this.v.Seats[s];
return Settings.LogRole&&q.Role!==Role.None?Names.Of$6(q.Role):q.Name;
}
 Said(s){
if(!Settings.LogRole||s==null||this.v==null){return s;}
for(let i of $it($L.OrderByDescending($L.Where($L.Range(0,this.v.Seats.length),((i)=>i!==this.v.Me&&this.v.Seats[i].Name.length>1)),((i)=>this.v.Seats[i].Name.length)))){s=$T.String_Replace(s,this.v.Seats[i].Name,this.SeatName(i));}
return s;
}
 static Lead(who,r){
return who===Names.Of$6(r)?who:$s(who)+"・"+$s(Names.Of$6(r));
}
 get Exposing(){
return this.choosing!=null&&this.choosing.Kind!==OptKind.Send&&this.choosing.Func===Func.Expose;
}
 MarkTargets(){
for(let kv of $it(this.seatEl)){GamePage.SetGlow(kv.Value,this.choosing!=null&&!this.peek&&!(this.Exposing)&&$C.has(this.choosing.Targets,kv.Key));}
for(let kv of $it(this.stackEl)){GamePage.SetGlow(kv.Value,this.choosing!=null&&this.Exposing&&$C.has(this.choosing.Targets,kv.Key));}
}
 static SetGlow(e,on){
e.Cursor=on?Cursors.Hand:null;
let mark=$L.FirstOrDefault($L.OfType((e).Children,Border),((b)=>b.Tag==="glow"));
if(mark!=null){mark.Visibility=on?Visibility.Visible:Visibility.Collapsed;}
}
 static GlowBorder(){
return $init(new Border(),$o1=>{$o1.Tag="glow";$o1.BorderBrush=Theme.Brass;$o1.BorderThickness=new Thickness(5);$o1.CornerRadius=new CornerRadius(10);$o1.Background=Theme.B("#30D3A94F");$o1.Visibility=Visibility.Collapsed;});
}
 SeatPos(s){
let n=this.v.Seats.length,i=(s-this.v.Me+n)%n;
if(i===0){return new Point(178,724);}
let k=Math.max(1,this.seatK),hw=122*k,hh=75*k,y0=5+hh,gap=150*k+9;
let side=n<=5?1:n<=7?2:3,mid=n-1-side*2;
if(mid<0){mid=0;}
let y1=Math.min(586-hh,398+(k-1)*300);
let ys=side===1?[285]:side===2?[y1,y1-Math.max(198,gap)]:[y0+2*Math.max(159,gap),y0+Math.max(159,gap),y0];
if(i<=side){return new Point(GamePage.TW-6-hw,ys[i-1]);}
let mx=Math.max(148*GamePage.TW/GamePage.TW,hw+4);
if(i<=side+mid){return mid===1?new Point(GamePage.CX,y0):new Point(i===side+1?GamePage.CX+mx:GamePage.CX-mx,y0);}
return new Point(6+hw,ys[n-1-i]);
}
 TransitPos(s){
let p=this.SeatPos(s);
if(s===this.v.Me){return new Point(GamePage.CX,500);}
if(p.X>GamePage.TW-260||p.X<250){
let d=122*Math.max(1,this.seatK)+56;
return new Point(p.X>GamePage.CX?p.X-d:p.X+d,p.Y);
}
return p.X===GamePage.CX?new Point(GamePage.CX+122*Math.max(1,this.seatK)+50,84):new Point(p.X,150*Math.max(1,this.seatK)+76);
}
 transitTag=null;
 TransitTag(){
let t=$s(Names.Of$2(this.v.Transit.Trans))+$s((this.v.Transit.Card==null?"":!this.v.Transit.FaceUp?"・只有你看得到":this.v.Transit.Trans!==Trans.Text?"・已翻開":""));
let sp=new StackPanel();
let a=Theme.Text(t,14,Theme.InkText,true);
a.HorizontalAlignment=HorizontalAlignment.Center;
sp.Children.Add(a);
let by=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;});
by.Children.Add(Theme.Text("由",14,Theme.Paper,true));
let b=Theme.Text(this.NameOf(this.v.Transit.Sender),14,Theme.Brass,true);
b.MaxWidth=110;
b.TextWrapping=TextWrapping.NoWrap;
b.TextTrimming=TextTrimming.CharacterEllipsis;
by.Children.Add(b);
by.Children.Add(Theme.Text("傳出",14,Theme.Paper,true));
sp.Children.Add($init(new Border(),$o1=>{$o1.Child=by;$o1.Background=Theme.Ink;$o1.CornerRadius=new CornerRadius(3);$o1.Padding=new Thickness(6,1,6,2);$o1.HorizontalAlignment=HorizontalAlignment.Center;}));
let tag=$init(new Border(),$o1=>{$o1.Child=sp;$o1.Background=Theme.Brass;$o1.CornerRadius=new CornerRadius(5);$o1.Padding=new Thickness(4,1,4,4);});
tag.Measure(new Size(400,200));
return tag;
}
 TagPos(s,tag){
let p=this.TransitPos(s);
return s===this.v.Me?new Point(p.X+50+tag.DesiredSize.Width/2,p.Y-20):new Point(p.X,p.Y+66+tag.DesiredSize.Height/2);
}
 IntelPos(s){
let p=this.SeatPos(s);
return s===this.v.Me?new Point(120,684):new Point(p.X,p.Y+28*this.seatK);
}
 static get DeckPos(){
return new Point(GamePage.CX-120,455);
}
 static get DiscardPos(){
return new Point(GamePage.CX+120,455);
}
 Render(){
if(this.v==null){return;}
this.seatK=GamePage.SeatScale(this.v.Seats.length);
this.HidePreview();
this.seatLayer.Children.Clear();
this.midLayer.Children.Clear();
this.seatEl.clear();
this.stackEl.clear();
this.stackTags.length=0;
this.transitEl=null;
this.transitTag=null;
for(let i=0;i<this.v.Seats.length;i++){this.RenderSeat(i);}
this.Pile(GamePage.DeckPos,"牌庫",this.v.DeckCount,true);
this.Pile(GamePage.DiscardPos,"棄牌",this.v.DiscardCount,false);
for(let i=0;i<this.v.Stack.length;i++){
let k=this.v.Stack[i];
let g=new Grid();
g.Children.Add(GamePage.StackCard(k.Card,k.Func,k.Skill,this.v.Seats[k.Seat].Role,116));
g.Children.Add(GamePage.GlowBorder());
$ev(g,"MouseLeftButtonUp",((s,e)=>{
if(this.choosing!=null&&this.Exposing&&$C.has(this.choosing.Targets,k.Id)){this.Reply(this.choosing,k.Id);}
}));
if(k.Card!=null){this.Hover(g,k.Card);}
let p=this.StackPos(i,this.v.Stack.length);
Theme.At(g,p.X-58,p.Y-87,this.midLayer);
$ds(this.stackEl,k.Id,g);
this.StackTags(k,i,g);
}
if(this.v.Transit!=null){
let p=this.TransitPos(this.v.Transit.At);
let g=new Grid();
g.Children.Add(CardArt.FrontOrBack(this.v.Transit.Card,84));
g.Children.Add($init(new Border(),$o1=>{$o1.BorderBrush=Theme.Brass;$o1.BorderThickness=new Thickness(2.5);$o1.CornerRadius=new CornerRadius(7);}));
if(this.v.Transit.Card!=null){this.Hover(g,this.v.Transit.Card);}
this.transitEl=Theme.At(g,p.X-42,p.Y-63,this.midLayer);
this.transitTag=this.TransitTag();
let m=this.TagPos(this.v.Transit.At,this.transitTag);
Theme.At(this.transitTag,m.X-this.transitTag.DesiredSize.Width/2,m.Y-this.transitTag.DesiredSize.Height/2,this.midLayer);
}
if(this.v.Started&&!this.v.Over){this.RenderPhase();}
this.turnText.Text=!this.v.Started?"準備開始":this.v.Over?"遊戲結束":this.v.Turn===this.v.Me?"你的回合":$s(this.SeatName(this.v.Turn))+"的回合";
this.RefreshAsk();
}
 turnClock=null;
 RenderPhase(){
let now=this.v.Transit!=null?1:this.v.Sent?2:0;
let big=this.v.Stack.length===0&&this.v.Transit==null;
let w=["出牌","傳情報","結束回合"];
let sp=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;$o1.HorizontalAlignment=HorizontalAlignment.Center;});
let k=big?18:13;
for(let i=0;i<3;i++){
if(i>0){
let a=Theme.Text("›",k,Theme.Dim,true);
a.Margin=new Thickness(big?9:5,0,big?9:5,0);
a.VerticalAlignment=VerticalAlignment.Center;
sp.Children.Add(a);
}
sp.Children.Add($init(new Border(),$o1=>{$o1.Child=Theme.Text(w[i],k,i===now?Theme.InkText:Theme.Dim,i===now);$o1.Background=i===now?Theme.Brass:Brushes.Transparent;$o1.CornerRadius=new CornerRadius(12);$o1.Padding=new Thickness(big?14:8,1,big?14:8,big?3:2);}));
}
let box=$init(new StackPanel(),$o1=>{$o1.IsHitTestVisible=false;});
if(big){
let t=Theme.Text(this.v.Turn===this.v.Me?"你的回合":$s(this.SeatName(this.v.Turn))+"的回合",34,this.v.Turn===this.v.Me?Theme.Brass:Theme.Paper,true);
t.HorizontalAlignment=HorizontalAlignment.Center;
t.TextWrapping=TextWrapping.NoWrap;
t.Margin=new Thickness(0,0,0,10);
box.Children.Add(t);
}
box.Children.Add(sp);
this.turnClock=null;
if(big&&this.v.Turn===this.v.Me){
this.turnClock=Theme.Text(" ",18,Theme.Dim,true);
this.turnClock.HorizontalAlignment=HorizontalAlignment.Center;
this.turnClock.Margin=new Thickness(0,8,0,0);
box.Children.Add(this.turnClock);
}
box.Measure(new Size(600,200));
Theme.At(box,GamePage.CX-box.DesiredSize.Width/2,big?255:Math.min(565,GamePage.PromptY-25),this.midLayer);
}
 StackRow(n,gap,mid){
let left=14+244*this.seatK,right=GamePage.TW-14-244*this.seatK;
if(this.v.Transit!=null&&this.v.Transit.At!==this.v.Me){
let t=this.TransitPos(this.v.Transit.At);
if(t.Y>120){
if(t.X<GamePage.CX){left=Math.max(left,t.X+54);}
else {right=Math.min(right,t.X-54);}
}
}
gap.v=n<2?136:Math.max(40,Math.min(136,(right-left-116)/(n-1)));
let half=(gap.v*(n-1)+116)/2;
mid.v=Math.max(left+half,Math.min(right-half,GamePage.CX));
}
 StackPos(i,n){
let gap,mid;
this.StackRow(n,{get v(){return gap;},set v($){gap=$;}},{get v(){return mid;},set v($){mid=$;}});
return new Point(mid+(i-(n-1)/2)*gap,289);
}
 static StackName(k){
return k.Func===Func.None?Names.Of$5(k.Skill):Names.Of$4(k.Func);
}
 ExposeHit(k){
return k.Func===Func.Expose?$L.FirstOrDefault(this.v.Stack,((x)=>x.Id===k.Target)):null;
}
 StackTags(k,i,card){
let n=this.v.Stack.length;
let gap,mid;
this.StackRow(n,{get v(){return gap;},set v($){gap=$;}},{get v(){return mid;},set v($){mid=$;}});
let p=this.StackPos(i,n);
let top=i===n-1;
let seen=top?116:Math.min(116,gap),x=p.X-58+seen/2,room=Math.max(seen,Math.min(gap-6,130));
let no=seen<70?$T.Int32_ToString(k.No):"第 "+k.No+" 張";
let put=((e,y)=>{
e.IsHitTestVisible=false;
e.Measure(new Size(400,300));
Theme.At(e,x-e.DesiredSize.Width/2,y,this.midLayer);
this.stackTags.push(({Key:i,Value:e}));
});
put($init(new Border(),$o1=>{$o1.Child=Theme.Text(top&&n>1?$s(no)+"・先生效":no,15,top?Theme.InkText:Theme.Paper,true);$o1.Background=top?Theme.Brass:Theme.Ink;$o1.BorderBrush=Theme.Brass;$o1.BorderThickness=new Thickness(1.5);$o1.CornerRadius=new CornerRadius(12);$o1.Padding=new Thickness(8,1,8,2);}),p.Y-101);
let hit=this.ExposeHit(k);
let box=$init(new StackPanel(),$o1=>{$o1.MaxWidth=room;});
let line=((s,size,b)=>{
let t=Theme.Text(s,size,b,true);
t.TextAlignment=TextAlignment.Center;
box.Children.Add(t);
});
line($s(this.NameOf(k.Seat))+$s((k.Target>=0&&k.Func!==Func.Expose?" → "+$s(this.NameOf(k.Target)):"")),15,Theme.Paper);
if(hit!=null){
line("識破第 "+hit.No+" 張",14,Theme.Bad);
line($s(this.NameOf(hit.Seat))+"的"+$s(GamePage.StackName(hit)),14,Theme.Bad);
}
put($init(new Border(),$o1=>{$o1.Child=box;$o1.Background=Theme.Ink;$o1.BorderBrush=hit!=null?Theme.Bad:Theme.Line;$o1.BorderThickness=new Thickness(1);$o1.CornerRadius=new CornerRadius(4);$o1.Padding=new Thickness(5,1,5,2);}),p.Y+90);
let by=$L.ToList($L.Select($L.Where(this.v.Stack,((q)=>q.Func===Func.Expose&&q.Target===k.Id)),((q)=>$T.Int32_ToString(q.No))));
if(by.length===0){return;}
card.Children.Add($init(new Border(),$o1=>{$o1.BorderBrush=Theme.Bad;$o1.BorderThickness=new Thickness(3);$o1.CornerRadius=new CornerRadius(8);$o1.IsHitTestVisible=false;}));
put($init(new Border(),$o1=>{$o1.Child=Theme.Text(seen<110?"被 "+$s($T.String_Join("、",by))+" 識破":"被第 "+$s($T.String_Join("、",by))+" 張識破",seen<80?11:13,Theme.Paper,true);$o1.Background=Theme.Bad;$o1.CornerRadius=new CornerRadius(4);$o1.Padding=new Thickness(5,1,5,2);}),p.Y-2);
}
 static StackCard(c,f,sk,role,w){
if(c!=null&&sk===Skill.None){return CardArt.Front(c,w);}
let g=new Grid();
g.Children.Add(f===Func.None&&role!==Role.None?CardArt.RoleCard(role,w):c!=null?CardArt.Front(c,w):sk!==Skill.None?CardArt.Plain(f,w):CardArt.Back(w));
let t=sk!==Skill.None?$s(Names.Of$5(sk))+$s((f===Func.None?"":"→"+$s(Names.Of$4(f)))):Names.Of$4(f);
g.Children.Add($init(new Border(),$o1=>{$o1.Child=Theme.Text(t,w*(t.length>4?0.12:0.16),Theme.InkText,true);$o1.Background=Theme.Brass;$o1.CornerRadius=new CornerRadius(4);$o1.Padding=new Thickness(6,2,6,3);$o1.HorizontalAlignment=HorizontalAlignment.Center;$o1.VerticalAlignment=VerticalAlignment.Top;$o1.Margin=new Thickness(0,w*0.1,0,0);}));
return g;
}
 Pile(p,name,n,back){
if(n===0){Theme.At($init(new Border(),$o1=>{$o1.Width=72;$o1.Height=108;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(2);$o1.CornerRadius=new CornerRadius(6);}),p.X-36,p.Y-54,this.midLayer);}
for(let i=Math.min(3,Math.trunc((n+9)/10));i>0;i--){
let c=CardArt.Back(72);
c.Opacity=back?1:0.45;
Theme.At(c,p.X-36-i*2,p.Y-54-i*2,this.midLayer);
}
let t=Theme.Text($s(name)+" "+n,15,Theme.Dim,true);
Theme.At(Theme.Center(t,110),p.X-55,p.Y+57,this.midLayer);
}
 RenderSeat(i){
let s=this.v.Seats[i];
let me=i===this.v.Me,turn=this.v.Started&&this.v.Turn===i&&!this.v.Over;
let p=this.SeatPos(i);
let w=me?336:244,h=me?264:150;
let c=$init(new Canvas(),$o1=>{$o1.Width=w;$o1.Height=h;});
c.Children.Add($init(new Border(),$o1=>{$o1.Width=w;$o1.Height=h;$o1.CornerRadius=new CornerRadius(10);$o1.Background=turn?Theme.PanelHi:Theme.Panel;$o1.BorderBrush=turn?Theme.Brass:Theme.Line;$o1.BorderThickness=new Thickness(turn?3:1.5);}));
let tx=12;
if(!me){
tx=62;
if(!this.v.UseRoles){Theme.At(CardArt.Avatar(GamePage.SeatTint(i),44),10,10,c);}
else {
let por=s.Role!==Role.None&&s.RoleUp?CardArt.RoleCard(s.Role,47):CardArt.RoleBack(47);
Theme.At(por,8,7,c);
if(s.Role!==Role.None&&!s.RoleUp){
let g0=CardArt.RoleCard(s.Role,47);
g0.Opacity=0.4;
Theme.At(g0,8,7,c);
por=g0;
}
if(s.Role!==Role.None){this.HoverRole(por,s.Role,s.Spent);}
if(s.Spent!=null&&s.Spent.length>0){Theme.At(GamePage.SpentTag($L.All(s.Spent,((k)=>Roles.IsLimit(k)))?"限定已用":$L.All(s.Spent,$m(GamePage,"Gone"))?"已用過":"已發動",47,11),8,61,c);}
}
}
let role=this.v.UseRoles?$s((s.Role===Role.None?"蓋伏":$s(Names.Of$6(s.Role))+$s((s.RoleUp?"":"（蓋）"))))+"・":"";
let nm=Theme.Text($s(s.Name)+$s((me?"（你）":"")),18,Theme.Paper,true);
nm.TextWrapping=TextWrapping.NoWrap;
Theme.At(nm,tx,5,c);
let kind=s.Auto?"電腦代打":s.Kind===SeatKind.Ai?"電腦"+$s((s.Level===AiLevel.Easy?"簡單":s.Level===AiLevel.Normal?"普通":s.Level===AiLevel.Hard?"困難":"瘋狂")):s.Connected?"":"斷線";
let kt=Theme.Text(kind,12,s.Connected?Theme.Dim:Theme.Bad);
kt.TextWrapping=TextWrapping.NoWrap;
kt.Measure(new Size(200,40));
Theme.At(kt,w-10-kt.DesiredSize.Width,9,c);
let sub=Theme.Text($s(role)+"手牌 "+s.HandCount,14,Theme.Dim);
sub.TextWrapping=TextWrapping.NoWrap;
if(me){
sub.Measure(new Size(300,40));
Theme.At(sub,w-12-sub.DesiredSize.Width,8,c);
}
else {Theme.At(sub,tx,29,c);}
let x=tx,cy=me?36:51,cw=me?74:56;
for(let k of $it([CardColor.Red,CardColor.Blue,CardColor.Black])){
let n=$L.Count(s.Intel,((q)=>q.Has(k)));
let sp=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;$o1.HorizontalAlignment=HorizontalAlignment.Center;$o1.VerticalAlignment=VerticalAlignment.Center;});
sp.Children.Add(CardArt.Mark(k,10,Theme.Paper));
let t=Theme.Text($s(Names.Of(k))+" "+n,14.5,Theme.Paper,true);
t.Margin=new Thickness(4,0,0,0);
sp.Children.Add(t);
let near=(k===CardColor.Black?n>=2:n===2)&&s.Alive&&!this.v.Over;
let hot=k===CardColor.Black?Theme.B("#FFB03A"):Theme.Glow(k);
if(near){
Theme.At($init(new Border(),$o1=>{$o1.Width=cw+10;$o1.Height=34;$o1.CornerRadius=new CornerRadius(8);$o1.Background=hot;$o1.Opacity=0.3;}),x-5,cy-5,c);
for(let q of $it(sp.Children)){if((q instanceof TextBlock)){(q).Foreground=Theme.InkText;}}
sp.Children.RemoveAt(0);
sp.Children.Insert(0,CardArt.Mark(k,10,Theme.InkText));
}
Theme.At($init(new Border(),$o1=>{$o1.Child=sp;$o1.Width=cw;$o1.Height=24;$o1.CornerRadius=new CornerRadius(4);$o1.Background=near?hot:Theme.Of(k);$o1.BorderBrush=near?Theme.Paper:Theme.Line;$o1.BorderThickness=new Thickness(near?2:1);}),x,cy,c);
x+=cw+4;
}
let id=!me&&s.Identity>=0,mark=!me&&!id&&this.v.Started&&!this.v.Over;
let ptag=me?null:this.ProbeTag(i,116);
let bar=!me&&(ptag!=null||this.notes.has(i));
let iw=me?34:bar?29:42,iy=me?66:80,ix=me?12:62,room=w-ix-(me?10:46),step=s.Intel.length>1?Math.min(iw+2,(room-iw)/(s.Intel.length-1)):0;
x=ix;
for(let q of $it(s.Intel)){
let im=CardArt.Front(q,iw);
this.Hover(im,q);
Theme.At(im,x,iy,c);
x+=step;
}
if(me){
this.RenderMyIdentity(c,s);
let pr=this.ProbeTag(i,74);
if(pr!=null){Theme.At(pr,250,38,c);}
}
else {
if(id){
Theme.At(CardArt.Identity(s.Identity,32),w-40,78,c);
if(s.Joined){Theme.At($init(new Border(),$o1=>{$o1.Child=Theme.Text("換",12,Theme.Paper,true);$o1.Background=Theme.Of$2(s.Identity);$o1.BorderBrush=Theme.Brass;$o1.BorderThickness=new Thickness(1);$o1.CornerRadius=new CornerRadius(3);$o1.Padding=new Thickness(3,0,3,1);}),w-26,72,c);}
if(s.Secret){Theme.At($init(new Border(),$o1=>{$o1.Child=Theme.Text("密",12,Theme.InkText,true);$o1.Background=Theme.Brass;$o1.CornerRadius=new CornerRadius(3);$o1.Padding=new Thickness(3,0,3,1);}),w-24,74,c);}
}
if(mark){
Theme.At(this.MarkBox(i),w-42,72,c);
let mk=GamePage.Sure(i,this.v),mine=0;
if(mk>2&&$C.tryGet(this.marks,i,{get v(){return mine;},set v($){mine=$;}},0)){mk=mine;}
if(mk<3){Theme.At($init(new Border(),$o1=>{$o1.Width=7;$o1.Height=h-24;$o1.CornerRadius=new CornerRadius(3);$o1.Background=Theme.Of$2(mk);}),0,12,c);}
}
if(this.notes.has(i)){Theme.At(this.NoteTag(i,w-16-(ptag==null?0:120)),8,125,c);}
else {Theme.At(this.Pencil(i),8,121,c);}
if(ptag!=null){Theme.At(ptag,w-124,125,c);}
}
let by=p.Y-h/2*(me?1:Math.max(1,this.seatK))<14?(-3):(-12);
if(s.Locked){Theme.At(GamePage.Badge(Func.Lock,"鎖定"),w-82,by,c);}
if(s.Lured){
c.Opacity=0.55;
Theme.At(GamePage.Badge(Func.Lure,"調離"),w-(s.Locked?164:82),by,c);
}
if(!s.Alive){
for(let u of $it(c.Children)){if(!((u instanceof Image))&&!((u instanceof Border)&&(u).Tag==="note")){u.Opacity=0.4;}}
Theme.At(GamePage.Stamp(s.Killed?"死亡":"輸掉"),me?110:66,me?40:60,c);
}
let g=$init(new Grid(),$o1=>{$o1.Width=w;$o1.Height=h;$o1.RenderTransform=new TranslateTransform();});
g.Children.Add(c);
g.Children.Add(GamePage.GlowBorder());
$ev(g,"MouseLeftButtonUp",((o,e)=>{
if(this.choosing!=null&&!this.peek&&!this.Exposing&&$C.has(this.choosing.Targets,i)){this.Reply(this.choosing,i);}
}));
let sk=me?1:this.seatK;
if(!me){g.LayoutTransform=new ScaleTransform(sk,sk);}
Theme.At(g,p.X-w*sk/2,p.Y-h*sk/2,this.seatLayer);
$ds(this.seatEl,i,g);
}
 RenderMyIdentity(c,s){
let x=10;
if(this.v.Started){Theme.At(CardArt.Identity(this.v.Identity,92),x,122,c);}
else {Theme.At(CardArt.IdBack(92),x,122,c);}
x+=100;
if(s.Role!==Role.None){
let im=CardArt.RoleCard(s.Role,92);
if(!s.RoleUp){im.Opacity=0.55;}
this.HoverRole(im,s.Role,s.Spent);
im.Cursor=Cursors.Hand;
$ev(im,"MouseLeftButtonUp",((o,e)=>{
if(this.choosing!=null){return;}
e.Handled=true;
this.HidePreview();
this.OpenEmotes();
}));
Theme.At(im,x,122,c);
if(s.Spent!=null&&s.Spent.length>0){
let tags=$init(new StackPanel(),$o1=>{$o1.Width=92;$o1.IsHitTestVisible=false;});
let now=$L.ToList($L.Where(s.Spent,((k)=>!GamePage.Gone(k))));
if(now.length>0){tags.Children.Add(GamePage.SpentTag($s($T.String_Join("\n",$L.Select(now,((k)=>$s(Names.Of$5(k))+$s(($L.Contains(Roles.TurnSkills,k)?"・本回合":""))))))+"\n已發動",92,13));}
for(let k of $it($L.Where(s.Spent,$m(GamePage,"Gone")))){
let b=GamePage.SpentTag("",92,13);
(b.Child).Inlines.Add($init(new Run(Names.Of$5(k)),$o1=>{$o1.TextDecorations=TextDecorations.Strikethrough;}));
tags.Children.Add(b);
}
Theme.At(tags,x,126,c);
}
if(!s.RoleUp){Theme.At($init(new Border(),$o1=>{$o1.Child=Theme.Text("蓋伏中",14,Theme.InkText,true);$o1.Background=Theme.Brass;$o1.CornerRadius=new CornerRadius(4);$o1.Padding=new Thickness(6,1,6,2);}),x+17,180,c);}
x+=100;
}
if(!this.v.Started){return;}
let w=336-x-8;
let t=Theme.Text("你的身份",13,Theme.Dim);
Theme.At(t,x,122,c);
let n=Theme.Text(Names.Of$3(this.v.Identity),w>150?30:21,Theme.Brass,true);
n.Width=w;
Theme.At(n,x,138,c);
let goal=this.v.Identity===Faction.Lurker?"集滿 3 張紅色情報":this.v.Identity===Faction.Bureau?"集滿 3 張藍色情報":this.v.Identity===Faction.None?"身份牌已被取走":"任務："+$s(Roles.Get(s.Role).Mission);
let gy=w>150?180:170;
let q=Theme.Text(goal,16,Theme.Paper);
q.Width=w;
GamePage.FitSize(q,w>150?16:13,w,256-gy);
Theme.At(q,x,gy,c);
}
 Pencil(seat){
let ic=CardArt.Shape("M14,86 L20,62 L68,14 L86,32 L38,80 Z M60,22 L78,40",Brushes.Transparent,Theme.Dim,8,15);
ic.HorizontalAlignment=HorizontalAlignment.Center;
ic.VerticalAlignment=VerticalAlignment.Center;
let b=$init(new Border(),$o1=>{$o1.Tag="note";$o1.Child=ic;$o1.Width=47;$o1.Height=22;$o1.Background=Theme.Ink;$o1.CornerRadius=new CornerRadius(4);$o1.Cursor=Cursors.Hand;$o1.ToolTip="寫註記（只有你看得到）";});
$ev(b,"MouseLeftButtonUp",((o,e)=>{
if(this.choosing!=null){return;}
e.Handled=true;
Sound.Play("按鈕");
this.EditNote(seat);
}));
return b;
}
 NoteTag(seat,w){
let s;
let has=$C.tryGet(this.notes,seat,{get v(){return s;},set v($){s=$;}},null);
let t=Theme.Text(has?s:"＋ 寫註記",has?13.5:12.5,has?Theme.InkText:Theme.Dim,has);
t.TextWrapping=TextWrapping.NoWrap;
t.TextTrimming=TextTrimming.CharacterEllipsis;
t.VerticalAlignment=VerticalAlignment.Center;
let b=$init(new Border(),$o1=>{$o1.Tag="note";$o1.Child=t;$o1.Width=w;$o1.Height=20;$o1.Background=has?Theme.B("#F2D769"):Theme.Ink;$o1.CornerRadius=new CornerRadius(4);$o1.Padding=new Thickness(7,0,7,0);$o1.Cursor=Cursors.Hand;$o1.ToolTip=has?s:null;});
$ev(b,"MouseLeftButtonUp",((o,e)=>{
if(this.choosing!=null){return;}
e.Handled=true;
Sound.Play("按鈕");
this.EditNote(seat);
}));
return b;
}
 ProbeTag(seat,w){
let l=(this.v.Seats[seat].Probes??[]);
let used=$L.ToList($L.Where(this.AllProbes(),((k)=>k.Value.By===seat)));
if(l.length+used.length===0){return null;}
let r=($L.LastOrDefault(l,((k)=>!k.Unsure&&!k.Old))??$L.LastOrDefault(l));
let sure=r!=null&&!r.Unsure&&!r.Old;
let real=GamePage.Sure(seat,this.v);
let s=w<100?$s(($L.Any(l,((k)=>k.Doc))?"線索 ":"試探 "))+(l.length+used.length):real!==Faction.None?"是"+$s(Names.Of$3(real)):r==null?"發動試探 "+used.length+" 次":$s((l.length>1?l.length+" 次・":sure?"":"試探："))+$s((sure?this.ProbeEnd(r,seat):GamePage.ProbeWord(r)));
let t=Theme.Text(s,12.5,sure?Theme.InkText:Theme.Paper,true);
t.TextWrapping=TextWrapping.NoWrap;
t.HorizontalAlignment=HorizontalAlignment.Center;
t.VerticalAlignment=VerticalAlignment.Center;
let b=$init(new Border(),$o1=>{$o1.Tag="note";$o1.Child=t;$o1.Width=w;$o1.Height=20;$o1.Background=sure?Theme.Brass:Theme.B("#4A5F8C");$o1.CornerRadius=new CornerRadius(4);});
this.HoverShow(b,(()=>{
let sp=$init(new StackPanel(),$o1=>{$o1.Width=400;$o1.Margin=new Thickness(16,10,16,14);});
let who=this.NameOf(seat);
if(l.length>0){sp.Children.Add(Theme.Text($s(who)+$s(($L.Any(l,((k)=>k.Doc))?"的身份線索":"被試探的紀錄")),18,Theme.Brass,true));}
for(let k of $it($L.Reverse($L.AsEnumerable(l)))){sp.Children.Add(this.ProbeRow(seat,k,400));}
if(used.length>0){
let h=Theme.Text($s(who)+"發動試探的紀錄",18,Theme.Brass,true);
h.Margin=new Thickness(0,l.length>0?14:0,0,0);
sp.Children.Add(h);
}
for(let k of $it(used)){sp.Children.Add(this.ProbeRow(k.Key,k.Value,400));}
return $init(new Border(),$o1=>{$o1.Child=sp;$o1.Background=Theme.Ink;$o1.BorderBrush=Theme.Brass;$o1.BorderThickness=new Thickness(2);$o1.CornerRadius=new CornerRadius(8);});
}));
return b;
}
 ProbeEnd(k,seat){
if(k.Unsure){return "無法確定";}
let f=GamePage.Truth(k,this.v,seat);
if(f!==Faction.None){return "是"+$s(Names.Of$3(f));}
return $s((k.Old?"之前":""))+$s((k.Result===ProbeResult.Claim?"不是":"是"))+$s(Names.Of$3(k.Guess));
}
 ProbeRow(target,k,width){
let d=$init(new DockPanel(),$o1=>{$o1.Margin=new Thickness(14,8,14,9);});
let f=GamePage.Truth(k,this.v,target);
let by=Theme.Text(k.Doc?"公開文件":$s(this.NameOf(k.By))+"試探"+$s((k.By!==this.v.Me&&target!==this.v.Me?"・真相":"")),14,Theme.Dim);
by.VerticalAlignment=VerticalAlignment.Center;
by.Margin=new Thickness(12,0,0,0);
by.TextWrapping=TextWrapping.NoWrap;
DockPanel.SetDock(by,Dock.Right);
d.Children.Add(by);
let who=Theme.Text(this.NameOf(target),18,Theme.Paper,true);
who.Width=120;
who.TextWrapping=TextWrapping.NoWrap;
who.TextTrimming=TextTrimming.CharacterEllipsis;
who.VerticalAlignment=VerticalAlignment.Center;
DockPanel.SetDock(who,Dock.Left);
d.Children.Add(who);
let end=Theme.Text(this.ProbeEnd(k,target),18,f!==Faction.None?Theme.Word(f):k.Unsure||k.Old?Theme.Dim:Theme.Paper,f!==Faction.None);
end.VerticalAlignment=VerticalAlignment.Center;
d.Children.Add(end);
return $init(new Border(),$o1=>{$o1.Child=d;$o1.Width=width;$o1.Margin=new Thickness(0,8,0,0);$o1.Background=Theme.Panel;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1);$o1.CornerRadius=new CornerRadius(8);});
}
 static ProbeWord(r){
return r.Result===ProbeResult.Draw?"抽 1":r.Result===ProbeResult.Discard?"棄 1":"宣稱";
}
 static Badge(f,s){
let sp=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;});
sp.Children.Add(CardArt.Icon(f,Theme.InkText,18));
let t=Theme.Text(s,14,Theme.InkText,true);
t.Margin=new Thickness(4,0,0,0);
sp.Children.Add(t);
return $init(new Border(),$o1=>{$o1.Child=sp;$o1.Background=Theme.Brass;$o1.CornerRadius=new CornerRadius(5);$o1.Padding=new Thickness(7,3,8,3);});
}
 static Stamp(s){
return $init(new Border(),$o1=>{$o1.Child=Theme.Text(s,30,Theme.Bad,true);$o1.BorderBrush=Theme.Bad;$o1.BorderThickness=new Thickness(4);$o1.CornerRadius=new CornerRadius(6);$o1.Padding=new Thickness(12,0,12,2);$o1.Background=Theme.B("#A00E141A");$o1.RenderTransformOrigin=new Point(0.5,0.5);$o1.RenderTransform=new RotateTransform((-10));});
}
 RenderHand(){
this.handLayer.Children.Clear();
this.handEl.clear();
if(this.v==null){return;}
let picking=this.PickFromHand;
let n=this.v.Hand.length;
let w=GamePage.CardW,step=n>1?Math.min(w+10,(GamePage.HandW-w)/(n-1)):0,x0=356+(GamePage.HandW-(n-1)*step-w)/2;
for(let i=0;i<n;i++){
let c=this.v.Hand[i];
let po=picking?$L.FirstOrDefault(this.ask.Options,((o)=>o.CardId===c.Id)):null;
let usable=picking?po!=null:this.ask!=null&&this.choosing==null&&(this.ask.Kind===AskKind.Main||this.ask.Kind===AskKind.Respond)&&$L.Any(this.ask.Options,((o)=>o.CardId===c.Id&&(o.Kind===OptKind.Play||o.Kind===OptKind.Send)));
let sel=picking?po!=null&&$C.has(this.picks,po.Id):c.Id===this.selected;
let g=$init(new Grid(),$o1=>{$o1.Cursor=usable?Cursors.Hand:null;});
let im=CardArt.Front(c,w);
g.Children.Add(im);
g.Children.Add($init(new Border(),$o1=>{$o1.CornerRadius=new CornerRadius(9);$o1.BorderThickness=new Thickness(sel?5:3);$o1.BorderBrush=sel?Theme.Brass:usable?Theme.BrassDark:Brushes.Transparent;}));
if(this.ask!=null&&!usable&&!sel&&this.ask.Kind!==AskKind.Mulligan){im.Opacity=0.5;}
$ev(g,"MouseLeftButtonUp",((s,e)=>{
if(!usable){return;}
if(picking){
this.TogglePick(po.Id);
return;
}
Sound.Play("按鈕");
this.selected=sel?(-1):c.Id;
this.RefreshAsk();
}));
if(step<104&&i<n-1){
let nt=Theme.Text(Names.Of$4(c.Func),15,Theme.Paper,true);
nt.TextWrapping=TextWrapping.NoWrap;
GamePage.FitSize(nt,15,step-10,24);
nt.HorizontalAlignment=HorizontalAlignment.Center;
nt.VerticalAlignment=VerticalAlignment.Center;
g.Children.Add($init(new Border(),$o1=>{$o1.Child=nt;$o1.Width=step-2;$o1.Height=24;$o1.Background=Theme.Of$1(c);$o1.CornerRadius=new CornerRadius(0,0,0,6);$o1.HorizontalAlignment=HorizontalAlignment.Left;$o1.VerticalAlignment=VerticalAlignment.Bottom;$o1.Margin=new Thickness(3,0,0,3);$o1.IsHitTestVisible=false;}));
}
let hy=sel?GamePage.HandY-12:GamePage.HandY;
$ev(g,"MouseEnter",((s,e)=>Canvas.SetTop(g,hy-16)));
$ev(g,"MouseLeave",((s,e)=>Canvas.SetTop(g,hy)));
this.Hover(g,c);
Theme.At(g,x0+i*step,hy,this.handLayer);
$ds(this.handEl,c.Id,g);
}
}
 HandCenter(){
return new Point(356+GamePage.HandW/2,GamePage.HandY+GamePage.CardW*0.75);
}
 Hover(e,c){
this.HoverShow(e,(()=>{
let sp=$init(new StackPanel(),$o1=>{$o1.Width=230;});
sp.Children.Add(CardArt.Front(c,230));
if(c.Func!==Func.Probe){
let t=Theme.Text(Names.Describe(c),15,Theme.Paper);
t.Margin=new Thickness(10,6,10,8);
sp.Children.Add($init(new Border(),$o1=>{$o1.Child=t;$o1.Background=Theme.Ink;$o1.BorderBrush=Theme.Of$1(c);$o1.BorderThickness=new Thickness(2);}));
}
return sp;
}));
}
 static SpentTag(s,w,size){
let t=Theme.Text(s,size,Theme.B("#B4BCC3"),true);
t.TextAlignment=TextAlignment.Center;
t.HorizontalAlignment=HorizontalAlignment.Center;
return $init(new Border(),$o1=>{$o1.Child=t;$o1.Width=w;$o1.Background=Theme.B("#EA33393F");$o1.CornerRadius=new CornerRadius(4);$o1.Padding=new Thickness(1,1,1,2);$o1.IsHitTestVisible=false;});
}
 HoverRole(e,r,spent=null){
this.HoverShow(e,(()=>{
let sp=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;$o1.Width=610;$o1.Background=Theme.Ink;});
sp.Children.Add(CardArt.RoleCard(r,220));
let t=GamePage.RoleText(Roles.Get(r),366,16,spent);
t.Margin=new Thickness(12,8,8,8);
sp.Children.Add(t);
return $init(new Border(),$o1=>{$o1.Child=sp;$o1.Background=Theme.Ink;$o1.BorderBrush=Theme.Brass;$o1.BorderThickness=new Thickness(2);});
}));
}
 HoverShow(e,make){
UiExt.Background(e);
$ev(e,"MouseEnter",((s,a)=>{
this.HidePreview();
let p=e.TranslatePoint(new Point(e.ActualWidth/2,0),this);
let x=make();
x.IsHitTestVisible=false;
x.Measure(new Size(1000,1000));
let k=Math.min(Settings.TextScale,Math.min((GamePage.TW-30)/x.DesiredSize.Width,(p.Y>600?574:840)/x.DesiredSize.Height));
x.LayoutTransform=new ScaleTransform(k,k);
x.Measure(new Size(1200,1000));
let w=x.DesiredSize.Width,h=x.DesiredSize.Height,y=p.Y-h-8;
if(p.Y>600){y=584-h;}
else {if(y<6){y=Math.max(4,Math.min(p.Y+e.ActualHeight*this.seatK+10,854-h));}}
this.preview=Theme.At(x,Math.max(6,Math.min(1130-w,p.X-w/2)),y,this.top);
}));
$ev(e,"MouseLeave",((s,a)=>this.HidePreview()));
}
 HidePreview(){
if(this.preview!=null){
this.top.Children.Remove(this.preview);
this.preview=null;
}
}
 hist=new GameLog();
 seen=null;
 shownRole=Settings.LogRole;
 Tag(s){
return s<0||s>=this.v.Seats.length?"":GameLog.Mark(s);
}
 find=null;
 findBtn=null;
 finding=false;
 ToggleFind(){
this.finding=!this.finding;
(this.findBtn.Child).Text=this.finding?"關閉":"搜尋";
this.find.Visibility=this.finding?Visibility.Visible:Visibility.Collapsed;
this.find.Text="";
this.PlaceLog();
this.Relog();
if(this.finding){this.find.Focus();}
else {this.Focus();}
}
 LogLap(n){
let l=$init(new LogLine(),$o1=>{$o1.Text="第 "+n+" 輪";$o1.Ink=Theme.Paper;$o1.Head=true;$o1.Lap=true;});
this.hist.Lines.push(l);
if(this.finding&&$T.String_Trim(this.find.Text).length>0){this.Relog();}
else {this.log.Children.Add(this.hist.Row(l,14.5));}
this.logView.ScrollToEnd();
}
 NewLog(){
this.hist=new GameLog();
this.log.Children.Clear();
}
 EndLog(e){
this.hist.Factions=$L.ToList(e.Factions);
this.hist.Winners=$L.ToList(e.Winners);
if(this.seen!=null){this.hist.Joined=$L.ToList($L.Select(this.seen.Seats,((s)=>s.Joined)));}
Session.LastLog=this.hist;
}
 Learn(w){
if(this.hist.Learn(w)&&Settings.LogRole){this.Relog();}
}
 Relog(){
this.shownRole=Settings.LogRole;
this.log.Children.Clear();
let key=GameLog.Keys(this.finding?this.find.Text:"");
let l=this.hist.Pick(key);
for(let q of $it($L.Skip(l,Math.max(0,l.length-300)))){this.log.Children.Add(this.hist.Row(q,14.5,key));}
if(key.length>0&&l.length===0){this.log.Children.Add(Theme.Text("沒有符合的紀錄",14.5,Theme.Dim));}
this.logView.ScrollToEnd();
}
 static Held(w){
return $L.ToList($L.Select(w.Seats,((s)=>$L.ToArray($L.Select([CardColor.Red,CardColor.Blue,CardColor.Black],((k)=>$L.Count(s.Intel,((c)=>c.Has(k)))))))));
}
 Tally(was,now){
if(!this.v.Started||was.length!==now.length){return;}
for(let i=0;i<now.length;i++){
let a=was[i];
let b=now[i];
if(a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2]||!this.v.Seats[i].Alive&&b[0]+b[1]+b[2]===0){continue;}
this.Log("└ "+$s(this.Tag(i))+"情報",null,false,b);
}
}
 spoken=new Set([]);
 Prepare(){
for(let s of $it(this.v.Seats)){if($C.setAdd(this.spoken,s.Role)){
let r=s.Role;
Sound.Ready($L.Select($L.Range(0,Emotes.Names.length),((k)=>Emotes.Voice(r,k))));
}}
}
 Log(s,b=null,head=false,held=null){
let w=(this.seen??this.v);
if(w!=null){this.hist.Learn(w);}
let l=$init(new LogLine(),$o1=>{$o1.Text=s;$o1.Ink=(b??Theme.Dim);$o1.Head=head;$o1.Held=held;$o1.Known=w==null?null:$L.ToList($L.Select(w.Seats,((x,i)=>GamePage.KnownOf(w,i))));});
this.hist.Lines.push(l);
if(this.finding&&$T.String_Trim(this.find.Text).length>0){
this.Relog();
return;
}
this.log.Children.Add(this.hist.Row(l,14.5));
if(this.log.Children.Count>300){this.log.Children.RemoveAt(0);}
this.logView.ScrollToEnd();
}
 static KnownOf(w,i){
if(!w.Started){return Faction.None;}
if(i===w.Me){return w.Identity;}
let s=w.Seats[i];
if(s.Identity>=0){return s.Identity;}
return GamePage.Sure(i,w);
}
 OpenHistory(){
if(this.codex!=null){return;}
this.codex=GamePage.Spread(new HistoryPage(this.hist,$m(this,"CloseCodex")));
this.top.Children.Add(this.codex);
}
 chat=null;
 Talk(c){
this.chat.Show(c);
if(this.closed||this.v==null||!this.v.Started||c.Seat<0||c.Seat>=this.v.Seats.length){return;}
if(!c.Mine){Sound.Play("傳到下家");}
this.Balloon(c.Seat,c.Text,Theme.B("#3F74A8"));
}
 static Ease(x){
x=Math.max(0,Math.min(1,x));
return x*x*(3-2*x);
}
 static Part(x,a,b){
return Math.max(0,Math.min(1,(x-a)/(b-a)));
}
 static Tex(name){
let k=GamePage.TW/1140;
let i=CardArt.Art(name,GamePage.TW,860*k);
if(i!=null){Canvas.SetTop(i,360-360*k);}
return i;
}
 Cover(b){
let r=$init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;$o1.Fill=b;$o1.Opacity=0;});
this.fx.Children.Add(r);
return r;
}
 Card3(role,s,who,w,size){
let g=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;});
g.Children.Add(CardArt.RoleCard(role,w));
let sp=$init(new StackPanel(),$o1=>{$o1.Margin=new Thickness(26,0,0,0);$o1.VerticalAlignment=VerticalAlignment.Center;});
g.Children.Add(sp);
let a=Theme.Text($s(GamePage.Lead(who,role))+$s((Roles.IsLimit(s)?"・限定技能":"")),size*0.34,GamePage.LimitText,true);
a.TextWrapping=TextWrapping.NoWrap;
sp.Children.Add(a);
let b=Theme.Text(Names.Of$5(s),size,Theme.Paper,true);
b.TextWrapping=TextWrapping.NoWrap;
sp.Children.Add(b);
return g;
}
 async FxAim(e,who,tgt){
let D=250;
GamePage.Play1("技能_限定");
let a=new Point(GamePage.CX,325),b=this.SeatPos(e.Target);
let side=b.X<GamePage.CX?1:(-1);
let mid=new Point(GamePage.CX+side*260,190);
let hole=this.Put($init(new Ellipse(),$o1=>{$o1.Width=5050;$o1.Height=5050;$o1.Stroke=Theme.B("#F2030608");$o1.StrokeThickness=2400;}),a);
let glass=this.Put($init(new Ellipse(),$o1=>{$o1.Width=250;$o1.Height=250;$o1.Fill=new RadialGradientBrush(Color.FromArgb(0,120,200,170),Color.FromArgb(90,10,40,34));}),a);
let calm=this.Put(GamePage.Reticle(Theme.B("#C8E8DC"),250),a);
let hot=this.Put(GamePage.Reticle(Theme.B("#FF4A4A"),250),a);
hot.Fade(0);
let name=this.Put(this.Card3(Role.ShanLing,e.Skill,who,130,62),new Point(GamePage.CX,b.Y>430?190:690));
let all=[hole,glass,calm,hot];
let at=((x)=>{
let p=x<0.45?GamePage.Lerp(a,mid,GamePage.Ease(x/0.45)):GamePage.Lerp(mid,b,GamePage.Ease((x-0.45)/0.55));
return new Point(p.X+Math.sin(x*17)*7,p.Y+Math.cos(x*13)*9);
});
(await Anim.Run(1250,((x)=>{
let p=at(x);
let o=Math.min(1,x*7);
for(let q of $it(all)){q.At(p);}
hole.Fade(o);
glass.Fade(o);
calm.Fade(o);
name.Fade(Math.min(1,x*5));
}),false));
GamePage.Play1("鎖定");
let z=at(1);
(await Anim.Run(520,((x)=>{
let k=1-0.16*GamePage.Ease(x*2);
let p=GamePage.Lerp(z,b,GamePage.Ease(x*2));
for(let q of $it(all)){q.At(p);}
glass.Scale(k);
calm.Scale(k);
hot.Scale(k);
hole.Scale(k);
hot.Fade(x<0.5?(Math.sin(x*50)>0?1:0.25):1);
calm.Fade(0);
}),false));
(await Anim.Run(260,((x)=>{
for(let q of $it(all)){q.Fade(1-x);}
name.Fade(1-x);
})));
for(let q of $it(all)){q.Kill();}
name.Kill();
}
 async FxSnipe(e){
let from=this.IntelPos(e.Target),c=new Point(GamePage.CX,310),gun=this.SeatPos(e.Seat);
let rnd=new Random();
let dark=this.Cover(Theme.B("#060A0D"));
let hit=new Point(rnd.Next((-26),27),rnd.Next((-60),(-18)));
let card=e.Card;
let br=new GamePage_BrokenCard((()=>CardArt.Front(card,240)),[hit],rnd);
br.Pose(0,(-1));
let q=this.Put(br.Root,from,0.15);
(await Anim.Run(330,((x)=>{
q.At(GamePage.Lerp(from,c,x));
q.Scale(0.15+0.75*x);
dark.Opacity=0.72*x;
})));
let p=new Point(c.X+hit.X*0.9,c.Y+hit.Y*0.9);
let dot=this.Put(this.Glow(Theme.B("#FF2A2A"),46),p);
let core=this.Put($init(new Ellipse(),$o1=>{$o1.Width=8;$o1.Height=8;$o1.Fill=Theme.B("#FFD0D0");}),p);
(await Anim.Run(560,((x)=>{
let k=1-GamePage.Ease(x*1.15);
let m=new Point(p.X+Math.sin(x*11)*70*k,p.Y+Math.cos(x*8)*90*k);
dot.At(m);
core.At(m);
}),false));
dot.Kill();
core.Kill();
GamePage.Play1("勝利_槍響");
let dx=p.X-gun.X,dy=p.Y-gun.Y;
let l1=$init(new Line(),$o1=>{$o1.X1=gun.X;$o1.Y1=gun.Y;$o1.X2=p.X;$o1.Y2=p.Y;$o1.Stroke=Theme.B("#66FFC766");$o1.StrokeThickness=12;});
let l2=$init(new Line(),$o1=>{$o1.X1=gun.X;$o1.Y1=gun.Y;$o1.X2=p.X;$o1.Y2=p.Y;$o1.Stroke=Theme.B("#FFF6DC");$o1.StrokeThickness=3.5;});
this.fx.Children.Add(l1);
this.fx.Children.Add(l2);
let hole=this.Put(GamePage.BulletHole(rnd),p,0.3);
let flash=this.Put(this.Glow(Theme.B("#FFE2A0"),460),p);
let muzzle=this.Put(this.Glow(Theme.B("#FFD27A"),220),gun);
let white=this.Cover(Theme.B("#FFF8E8"));
let sparks=$L.ToList($L.Select($L.Range(0,26),((k)=>({A:rnd.NextDouble()*3.1415926535897931*2,R:70+rnd.NextDouble()*210,S:this.Put($init(new Ellipse(),$o1=>{$o1.Width=4+k%3;$o1.Height=4+k%3;$o1.Fill=Theme.B(k%3===0?"#FFF3C4":"#FFB347");}),p)}))));
(await Anim.Run(520,((x)=>{
let y=1-(1-x)*(1-x),kick=Math.sin(x*46)*13*(1-x)*(1-x);
br.Pose(x*520,(-1));
q.At(new Point(c.X+kick,c.Y));
hole.At(new Point(p.X+kick,p.Y));
hole.Scale(0.3+0.6*Math.min(1,x*8));
white.Opacity=0.5*Math.max(0,1-x*6);
flash.Fade(Math.max(0,1-x*2));
flash.Scale(0.6+x);
muzzle.Fade(Math.max(0,1-x*4));
l1.Opacity=Math.max(0,1-x*3.2);
l2.Opacity=Math.max(0,1-x*5);
for(let k of $it(sparks)){
k.S.At(new Point(p.X+Math.cos(k.A)*k.R*y,p.Y+Math.sin(k.A)*k.R*y+90*x*x));
k.S.Fade(1-x);
}
}),false));
this.Smoke$1(p,rnd);
this.fx.Children.Remove(l1);
this.fx.Children.Remove(l2);
this.fx.Children.Remove(white);
flash.Kill();
muzzle.Kill();
for(let k of $it(sparks)){k.S.Kill();}
(await Anim.Wait(160));
GamePage.Play1("勝利_碎裂");
(await Anim.Run(620,((x)=>{
br.Pose(9999,x);
hole.Fade(1-Math.min(1,x*5));
dark.Opacity=0.72*(1-GamePage.Part(x,0.45,1));
}),false));
q.Kill();
hole.Kill();
this.fx.Children.Remove(dark);
}
 static Reticle(b,d){
let g=$init(new Canvas(),$o1=>{$o1.Width=d;$o1.Height=d;});
let m=d/2;
let bar=((x,y,w,h)=>Theme.At($init(new Rectangle(),$o1=>{$o1.Width=w;$o1.Height=h;$o1.Fill=b;}),x,y,g));
Theme.At($init(new Ellipse(),$o1=>{$o1.Width=d;$o1.Height=d;$o1.Stroke=b;$o1.StrokeThickness=4;}),0,0,g);
Theme.At($init(new Ellipse(),$o1=>{$o1.Width=7;$o1.Height=7;$o1.Fill=b;}),m-3.5,m-3.5,g);
bar(0,m-0.75,m-16,1.5);
bar(m+16,m-0.75,m-16,1.5);
bar(m-0.75,0,1.5,m-16);
bar(m-0.75,m+16,1.5,m-16);
bar(0,m-2.5,d*0.17,5);
bar(d*0.83,m-2.5,d*0.17,5);
bar(m-2.5,d*0.83,5,d*0.17);
for(let i=1;i<=4;i++){
let k=i*d*0.072,s=i%2===0?12:7;
bar(m-k,m-s/2,1.5,s);
bar(m+k,m-s/2,1.5,s);
bar(m-s/2,m+k,s,1.5);
}
return g;
}
 IceShards(c,rnd){
let l=[];
let inv=CultureInfo.InvariantCulture;
for(let d of $it(GamePage.iceCut)){
let q=$L.ToList($L.Select($L.Select($T.String_Split($T.String_Substring(d,1,d.length-2),[" "]),((s)=>$T.String_Split(s,[","]))),((s)=>new Point($T.Double_Parse(s[0],inv)*(GamePage.TW/1140),360+($T.Double_Parse(s[1],inv)-360)*(GamePage.TW/1140)))));
let img=GamePage.Tex("特效_冰面");
if(img==null){break;}
let mid=new Point($L.Average(q,((k)=>k.X)),$L.Average(q,((k)=>k.Y)));
let g=$init(new GamePage_Shard(),$o1=>{$o1.E=$init(new Canvas(),$o2=>{$o2.Width=GamePage.TW;$o2.Height=860;$o2.Clip=Geometry.Parse("M"+$s($T.String_Join(" ",$L.Select(q,((s)=>$s($T.Double_ToString(s.X,"0.#",inv))+","+$s($T.Double_ToString(s.Y,"0.#",inv))))))+"Z");$o2.Opacity=0;});$o1.C=mid;$o1.Far=Math.sqrt((mid.X-c.X)*(mid.X-c.X)+(mid.Y-c.Y)*(mid.Y-c.Y));$o1.Seed=rnd.NextDouble();});
g.E.Children.Add(img);
g.E.RenderTransformOrigin=new Point(mid.X/GamePage.TW,mid.Y/860);
g.E.RenderTransform=$init(new TransformGroup(),$o1=>{{let $p2=$o1.Children;$p2.Add(g.Turn);$p2.Add(g.Move);}});
this.fx.Children.Add(g.E);
l.push(g);
}
return l;
}
 async FxCold(e,who){
let c=new Point(GamePage.CX+5,360);
let rnd=new Random();
this.fx.ClipToBounds=true;
GamePage.Play1("技能_限定");
GamePage.Play1("特效_結霜");
let tint=this.Cover(new RadialGradientBrush(Color.FromArgb(150,9,26,40),Color.FromArgb(215,12,44,66)));
let ice=$L.ToList($L.Select($L.Where($L.Select($L.Range(1,6),((i)=>GamePage.Tex("特效_冰霜"+i))),((i)=>i!=null)),((i)=>{
i.Opacity=0;
i.RenderTransformOrigin=new Point(0.5,0.5);
i.RenderTransform=new ScaleTransform(1,1);
this.fx.Children.Add(i);
return i;
})));
let fog=$L.ToList($L.Select($L.Range(0,7),((i)=>({X:90+i*165+rnd.Next((-40),41),Y:250+rnd.Next(0,420),D:rnd.NextDouble()*6,S:this.Put(this.Glow(Theme.B("#A9D6EA"),420+rnd.Next(0,200)),new Point(0,0))}))));
for(let f of $it(fog)){f.S.Fade(0);}
let plate=this.Put($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=460;$o1.Fill=new LinearGradientBrush($init(new GradientStopCollection(),$o2=>{$o2.Add(new GradientStop(Color.FromArgb(0,7,18,28),0));$o2.Add(new GradientStop(Color.FromArgb(215,7,18,28),0.3));$o2.Add(new GradientStop(Color.FromArgb(215,7,18,28),0.7));$o2.Add(new GradientStop(Color.FromArgb(0,7,18,28),1));}),new Point(0,0),new Point(0,1));}),c);
plate.Fade(0);
let halo=this.Put(this.Glow(Theme.B("#BFE8F8"),560),new Point(c.X-190,c.Y));
halo.Fade(0);
let name=this.Put(this.Card3(Role.Killer,e.Skill,who,220,96),c,0.96);
name.Fade(0);
let air=((ms)=>{
for(let f of $it(fog)){
f.S.At(new Point(f.X+Math.sin(ms/900+f.D)*60,f.Y-ms*0.035));
f.S.Fade(0.2*GamePage.Part(ms,250,1100)*(1-GamePage.Part(ms,2350,2750)));
}
});
(await Anim.Run(2250,((x)=>{
let ms=x*2250;
tint.Opacity=GamePage.Part(ms,0,350);
air(ms);
for(let i=0;i<ice.length;i++){
let k=GamePage.Ease(GamePage.Part(ms,60+i*185,420+i*185));
ice[i].Opacity=k;
let s=ice[i].RenderTransform;
s.ScaleX=s.ScaleY=1.05-0.05*k;
}
let n=GamePage.Ease(GamePage.Part(ms,560,900));
name.Fade(n);
name.Scale(0.96+0.04*GamePage.Part(ms,560,2250));
plate.Fade(n);
plate.ScaleX(1,0.3+0.7*n);
halo.Fade(0.34*n*(0.85+0.15*Math.sin(ms/260)));
}),false));
let sh=this.IceShards(c,rnd);
let split=$L.ToList($L.Where($L.Select($L.Range(1,3),((i)=>GamePage.Tex("特效_冰裂"+i))),((i)=>i!=null)));
for(let i of $it(split)){
i.Opacity=0;
this.fx.Children.Add(i);
}
GamePage.Play1("勝利_碎裂");
(await Anim.Run(560,((x)=>{
air(2250+x*560);
for(let i=0;i<split.length;i++){split[i].Opacity=GamePage.Part(x,i*0.2,i*0.2+0.1);}
let k=Math.sin(x*30)*5*(1-x);
name.At(new Point(c.X+k,c.Y));
}),false));
let white=this.Cover(Theme.B("#E8F8FF"));
for(let i of $it(split)){this.fx.Children.Remove(i);}
(await Anim.Run(900,((x)=>{
white.Opacity=0.32*(1-GamePage.Part(x,0,0.16));
for(let i of $it(ice)){i.Opacity=1-GamePage.Part(x,0,0.16);}
let f=1-GamePage.Part(x,0,0.2);
name.Fade(f);
plate.Fade(f);
halo.Fade(0.3*f);
air(2810+x*820);
tint.Opacity=1-GamePage.Part(x,0.15,0.85);
for(let g of $it(sh)){
let y=Math.max(0,x-g.Far/820*0.16)/0.84,dx=(g.C.X-c.X)/300,dy=(g.C.Y-c.Y)/300;
g.Move.X=dx*90*y*(0.6+g.Seed);
g.Move.Y=dy*50*y+(300+420*g.Seed)*y*y;
g.Turn.Angle=(g.Seed-0.5)*110*y;
g.E.Opacity=1-y*y;
}
}),false));
this.fx.ClipToBounds=false;
this.fx.Children.Remove(tint);
this.fx.Children.Remove(white);
for(let i of $it(ice)){this.fx.Children.Remove(i);}
for(let g of $it(sh)){this.fx.Children.Remove(g.E);}
for(let f of $it(fog)){f.S.Kill();}
name.Kill();
plate.Kill();
halo.Kill();
}
 async FxKiss(e,who,tgt){
let a=this.SeatPos(e.Seat),b=this.SeatPos(e.Target),c=new Point(GamePage.CX+5,330);
let rnd=new Random();
GamePage.Play1("技能_限定");
let dark=this.Cover(new RadialGradientBrush(Color.FromArgb(205,46,6,22),Color.FromArgb(245,8,2,6)));
let col=["#2B0710","#4D0A1B","#7A1028","#170308","#A01A38"];
let pet=$L.ToList($L.Select($L.Range(0,46),((i)=>({A:rnd.NextDouble()*3.1415926535897931*2,R:130+rnd.NextDouble()*470,T:rnd.NextDouble(),W:rnd.NextDouble()*6,V:0.7+rnd.NextDouble(),S:this.Put(GamePage.Petal(Theme.B(col[i%5]),26+rnd.Next(0,34)),a,0.3)}))));
let swirl=((i,t)=>{
let k=pet[i];
let g=k.A+t*1.5*k.V;
return new Point(c.X+Math.cos(g)*k.R*1.05,c.Y+Math.sin(g)*k.R*0.66+Math.sin(t*5+k.W)*14);
});
let turn=((i,t,size)=>{
let k=pet[i];
k.S.Rot((k.W*60+t*150*k.V)%360);
k.S.ScaleX(size*(0.25+0.75*Math.abs(Math.cos(t*3.2*k.V+k.W))),size);
});
let name=this.Put(this.Card3(Role.BlackRose,e.Skill,who,200,76),c,0.94);
name.Fade(0);
let now=0;
(await Anim.Run(1500,((x)=>{
now=x*1.5;
dark.Opacity=Math.min(1,x*3.5);
for(let i=0;i<pet.length;i++){
let y=GamePage.Ease(x*2.1-pet[i].T*0.5);
pet[i].S.At(GamePage.Lerp(a,swirl(i,now),y));
turn(i,now,0.3+0.7*y);
}
let f=GamePage.Part(x,0.14,0.34)*(1-GamePage.Part(x,0.86,1));
name.Fade(f);
name.Scale(0.94+0.06*x);
}),false));
name.Kill();
let glow=this.Put(this.Glow(Theme.B("#E0284C"),520),c,0.5);
glow.Fade(0);
let lips=this.Put(GamePage.Lips(300),c,1.5);
lips.Fade(0);
lips.Rot((-9));
GamePage.Play1("技能_血染玫瑰");
(await Anim.Run(900,((x)=>{
let t=now+x*0.9,y=GamePage.Ease(x*4);
for(let i=0;i<pet.length;i++){
pet[i].S.At(swirl(i,t));
turn(i,t,1);
}
lips.Fade(y);
lips.Scale(x<0.25?1.5-0.56*y:0.94+0.06*GamePage.Ease((x-0.25)*4));
glow.Fade(0.75*Math.sin(3.1415926535897931*Math.min(1,x*1.05)));
glow.Scale(0.5+0.7*x);
}),false));
glow.Kill();
now+=0.9;
let at=$L.ToList($L.Select($L.Range(0,pet.length),((i)=>swirl(i,now))));
(await Anim.Run(480,((x)=>{
let y=x*x;
lips.At(new Point(Anim.Lerp(c.X,b.X,y),Anim.Lerp(c.Y,b.Y,y)-Math.sin(y*3.1415926535897931)*46));
lips.Scale(1-0.62*y);
lips.Rot((-9)-8*y);
dark.Opacity=1-0.42*x;
for(let i=0;i<pet.length;i++){
let z=GamePage.Ease(x*1.5-pet[i].T*0.5),g=pet[i].A+z*5,r=(1-z)*60+92;
let to=new Point(b.X+Math.cos(g)*r*1.25,b.Y+Math.sin(g)*r*0.78);
pet[i].S.At(GamePage.Lerp(at[i],to,z));
turn(i,now+x*0.5,1-0.45*z);
}
}),false));
now+=0.5;
GamePage.Play1("鎖定");
let thorn=this.Put(GamePage.Thorns(250),b,1.9);
let ring=this.Ring(b,Theme.B("#E0284C"),240,420);
let el;
let tt=$C.tryGet(this.seatEl,e.Target,{get v(){return el;},set v($){el=$;}},null)?$as(el.RenderTransform,TranslateTransform):null;
(await Anim.Run(900,((x)=>{
let y=GamePage.Ease(x*4);
thorn.Scale(1.9-0.9*y);
thorn.Rot(70*(1-y));
thorn.Fade(y*(1-GamePage.Part(x,0.78,1)));
if(tt!=null){tt.X=x>0.2&&x<0.6?Math.sin(x*60)*6*(0.6-x)/0.4:0;}
for(let i=0;i<pet.length;i++){
let k=pet[i];
let g=k.A+5,r=92+120*x*k.V;
k.S.At(new Point(b.X+Math.cos(g)*r*1.25+Math.sin(x*6+k.W)*12,b.Y+Math.sin(g)*r*0.78+170*x*x*k.V));
turn(i,now+x,0.55);
k.S.Fade(1-GamePage.Part(x,0.35,0.95));
}
lips.Fade(1-GamePage.Part(x,0.75,1));
dark.Opacity=0.58*(1-GamePage.Part(x,0.5,1));
}),false));
(await ring);
if(tt!=null){tt.X=0;}
this.fx.Children.Remove(dark);
for(let k of $it(pet)){k.S.Kill();}
lips.Kill();
thorn.Kill();
}
 static Petal(b,s){
let g=$init(new Grid(),$o1=>{$o1.Width=s;$o1.Height=s;});
g.Children.Add(CardArt.Shape("M48,97 C26,88 6,62 12,34 C17,12 36,2 54,7 C66,3 86,14 90,36 C95,62 72,88 48,97Z",b,null,0,s));
g.Children.Add(CardArt.Shape("M48,97 C26,88 6,62 12,34 C16,16 30,6 44,6 C28,22 24,58 48,97Z",Theme.B("#55000000"),null,0,s));
g.Children.Add(CardArt.Shape("M56,10 C72,12 84,22 86,40 C88,54 80,68 70,78 C80,56 78,28 56,10Z",Theme.B("#40FFB4C2"),null,0,s));
return g;
}
 static Lips(s){
let g=$init(new Grid(),$o1=>{$o1.Width=s;$o1.Height=s;});
let add=((d,f,k,t)=>g.Children.Add(CardArt.Shape(d,f==null?Brushes.Transparent:Theme.B(f),k==null?null:Theme.B(k),t,s)));
add("M3,47 C16,40 27,25 39,24 C45,24 47,29 50,29 C53,29 55,24 61,24 C73,25 84,40 97,47 C84,46 72,45 62,46 C57,47 54,48 50,48 C46,48 43,47 38,46 C28,45 16,46 3,47Z","#960F2C",null,0);
add("M7,50 C20,49 31,50 40,51 C46,52 54,52 60,51 C69,50 80,49 93,50 C85,64 69,75 50,75 C31,75 15,64 7,50Z","#AD1534",null,0);
add("M30,55 C40,57 60,57 70,55 C66,62 58,65 50,65 C42,65 34,62 30,55Z","#38FF8098",null,0);
let rnd=new Random(7);
let up=new StringBuilder();
let inv=CultureInfo.InvariantCulture;
let f1=((v)=>$T.Double_ToString(v,"0.0",inv));
for(let x=12;x<89;x+=2.1+rnd.NextDouble()*1.9){
let u=Math.abs(x-50)/50,hi=17*(1-u*u),lo=23*(1-u*u),k=(x-50)*0.05,a=hi*(0.35+rnd.NextDouble()*0.6),c=lo*(0.4+rnd.NextDouble()*0.58),w=rnd.NextDouble()*1.6-0.8;
up.Append("M"+$s(f1(x))+","+$s(f1(46.5))+" Q"+$s(f1(x+w))+","+$s(f1(46-a*0.5))+" "+$s(f1(x-k))+","+$s(f1(46-a))+" M"+$s(f1(x))+",51.5 Q"+$s(f1(x-w))+","+$s(f1(51.5+c*0.5))+" "+$s(f1(x-k*1.6))+","+$s(f1(51.5+c))+" ");
}
add(up.ToString(),null,"#C0200510",0.8);
return g;
}
 static Thorns(d){
let g=$init(new Canvas(),$o1=>{$o1.Width=d;$o1.Height=d;});
let m=d/2;
let inv=CultureInfo.InvariantCulture;
let pt=((r,a)=>$s($T.Double_ToString((m+Math.cos(a)*r),"0.0",inv))+","+$s($T.Double_ToString((m+Math.sin(a)*r*0.72),"0.0",inv)));
for(let w of $it([({P:0,C:"#1C3A22"}),({P:3.1415926535897931,C:"#2C5531"})])){
let s=new StringBuilder();
for(let i=0;i<=96;i++){
let a=i*3.1415926535897931*2/96;
s.Append(i===0?"M":" L").Append(pt(m*0.9+Math.sin(a*9+w.P)*6,a));
}
g.Children.Add($init(new Path(),$o1=>{$o1.Data=Geometry.Parse(s.Append("Z").ToString());$o1.Stroke=Theme.B("#99050805");$o1.StrokeThickness=9;$o1.StrokeLineJoin=PenLineJoin.Round;}));
g.Children.Add($init(new Path(),$o1=>{$o1.Data=Geometry.Parse(s.ToString());$o1.Stroke=Theme.B(w.C);$o1.StrokeThickness=5.5;$o1.StrokeLineJoin=PenLineJoin.Round;}));
}
let t=new StringBuilder();
for(let i=0;i<26;i++){
let a=i*3.1415926535897931*2/26,r=m*0.9+Math.sin(a*9+(i%2)*3.1415926535897931)*6,o=i%2===0?17:(-15);
t.Append("M").Append(pt(r,a-0.045)).Append(" L").Append(pt(r+o,a+0.03)).Append(" L").Append(pt(r,a+0.045)).Append("Z ");
}
g.Children.Add($init(new Path(),$o1=>{$o1.Data=Geometry.Parse(t.ToString());$o1.Fill=Theme.B("#6E9A5F");$o1.Stroke=Theme.B("#1C3A22");$o1.StrokeThickness=1;}));
return g;
}
 LimitFx(e,who,tgt){
let at=e.Target>=0&&e.Target<this.v.Seats.length;
switch(e.Skill){
case Skill.DianShe:
return at?this.FxAim(e,who,tgt):null;
case Skill.HeiWen:
return at?this.FxKiss(e,who,tgt):null;
case Skill.LengXue:
return e.Type===Ev.Skill?this.FxCold(e,who):null;
case Skill.XiSheng:
return this.FxSmoke(e,who);
case Skill.JiaMi:
return this.FxCipher(e,who);
case Skill.TanPai:
return at?this.FxShowdown(e,who):null;
case Skill.TangLang:
return at?this.FxMantis(e,who):null;
case Skill.ChouHen:
return at?this.FxWine(e,who):null;
case Skill.ChuMai:
return at?this.FxSell(e,who):null;
case Skill.ZaoBi:
return this.FxWall(e,who);
case Skill.QingDi:
return at?this.FxWaltz(e,who):null;
case Skill.BianZhuang:
return at?this.FxFaces(e,who):null;
case Skill.ShaYi:
return at?this.FxSlash(e,who):null;
case Skill.YanXing:
return at?this.FxLamp(e,who):null;
case Skill.ShaShen:
return this.FxGuns(e,who);
case Skill.GuiJi:
return this.FxHat(e,who);
case Skill.NiZhuan:
return at?this.FxHawk(e,who):null;
case Skill.HeJin:
return this.FxArmor(e,who);
case Skill.MouLiMou:
return this.FxBoard(e,who);
case Skill.TianYi:
return this.FxNeedle(e,who);
case Skill.BuShu:
return at?this.FxDeploy(e,who):null;
case Skill.DuoDuo:
return at?this.FxPress(e,who):null;
case Skill.XiJie:
return this.FxClues(e,who);
case Skill.JiZhi:
return e.Type===Ev.Skill?this.FxScent(e,who):null;
case Skill.FanJi:
return this.FxFist(e,who);
default:
return null;
}
}
 static get Mid(){
return new Point(GamePage.CX+5,330);
}
 Bits(n,r,make){
return $L.ToArray($L.Select($L.Range(0,n),((i)=>{
let s=this.Put(make(i),GamePage.Mid);
s.Fade(0);
return $init(new GamePage_Bit(),$o1=>{$o1.S=s;$o1.A=r.NextDouble()*3.1415926535897931*2;$o1.R=r.NextDouble();$o1.V=0.6+r.NextDouble()*0.8;$o1.W=r.NextDouble()*6.28;$o1.P=r.NextDouble();});
})));
}
 Hid(e,p,k=1){
let s=this.Put(e,p,k);
s.Fade(0);
return s;
}
 static Arc(a,b,x,lift){
return new Point(a.X+(b.X-a.X)*x,a.Y+(b.Y-a.Y)*x-Math.sin(x*3.1415926535897931)*lift);
}
 static Vec(s,q){
let g=$init(new Grid(),$o1=>{$o1.Width=s;$o1.Height=s;});
for(let x of $it(q)){
let k=$T.String_Split(x,["|"]);
g.Children.Add(CardArt.Shape(k[0],k[1]==="-"?Brushes.Transparent:Theme.B(k[1]),k.length<3||k[2]==="-"?null:Theme.B(k[2]),k.length<4?0:$T.Double_Parse(k[3],CultureInfo.InvariantCulture),s));
}
return g;
}
 static Smoke(s,o=1){
let i=CardArt.Art("特效_煙",s,s);
if(i==null){return $init(new Canvas(),$o1=>{$o1.Width=s;$o1.Height=s;});}
i.Opacity=o;
return $init(new Grid(),$o1=>{$o1.Width=s;$o1.Height=s;{let $p2=$o1.Children;$p2.Add(i);}});
}
 Prey(seat,w){
let r=this.v.Seats[seat].Role;
if(r!==Role.None){return CardArt.RoleCard(r,w);}
let h=w*1.5;
let g=$init(new Canvas(),$o1=>{$o1.Width=w;$o1.Height=h;});
g.Children.Add(CardArt.RoleBack(w));
Theme.At($init(new Rectangle(),$o1=>{$o1.Width=w-8;$o1.Height=h*0.15;$o1.Fill=Theme.B("#D8080C10");}),4,h*0.8,g);
let n=Theme.Center(Theme.Text(this.NameOf(seat),w*0.11,Theme.Paper,true),w);
Theme.At(n,0,h*0.82,g);
return g;
}
 static Sized(w,h,p){
let c=$init(new Canvas(),$o1=>{$o1.Width=w;$o1.Height=h;});
c.Children.Add(p);
return c;
}
 Full(name){
let i=(GamePage.Tex(name)??$init(new Image(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;}));
i.Opacity=0;
this.fx.Children.Add(i);
return i;
}
 static Hex(s){
return ColorConverter.ConvertFromString(s);
}
 static CageH=1.88;
 keep=null;
 night=null;
 Begin(c0,c1){
this.keep=new Set([]);
for(let u of $it(this.fx.Children)){$C.setAdd(this.keep,u);}
this.night=this.Cover(new RadialGradientBrush(GamePage.Hex(c0),GamePage.Hex(c1)));
}
 async Go(e,who,ms,title,cues,draw,ty=0){
let p=new Point(GamePage.Mid.X,GamePage.Mid.Y+ty);
let band=this.Put($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=380;$o1.Fill=new LinearGradientBrush($init(new GradientStopCollection(),$o2=>{$o2.Add(new GradientStop(Color.FromArgb(0,6,10,14),0));$o2.Add(new GradientStop(Color.FromArgb(175,6,10,14),0.3));$o2.Add(new GradientStop(Color.FromArgb(175,6,10,14),0.7));$o2.Add(new GradientStop(Color.FromArgb(0,6,10,14),1));}),new Point(0,0),new Point(0,1));}),p);
band.Fade(0);
let role=e.Role!==Role.None?e.Role:this.v.Seats[e.Seat].Role;
let name=this.Put(this.Card3(role,e.Skill,who,176,78),p,0.95);
name.Fade(0);
let cue=$L.ToList($L.OrderBy($L.Select($L.Where($T.String_Split(cues,[" "]),((x)=>x.length>0)),((x)=>$T.String_Split(x,[":"]))),((x)=>$T.Double_Parse(x[0]))));
let next=0;
GamePage.Play1(Roles.IsLimit(e.Skill)?"技能_限定":"技能_"+$s(Names.Of$5(e.Skill)));
let k0=this.keep;
let nt=this.night;
this.fx.ClipToBounds=true;
(await Anim.Run(ms,((x)=>{
let m=x*ms;
while(next<cue.length&&m>=$T.Double_Parse(cue[next][0])){GamePage.Play1(cue[next++][1]);}
nt.Opacity=GamePage.Part(m,0,280)*(1-GamePage.Part(m,ms-360,ms));
let f=GamePage.Ease(GamePage.Part(m,120,380))*(1-GamePage.Ease(GamePage.Part(m,title-220,title)));
name.Fade(f);
band.Fade(f);
name.Scale(0.95+0.05*GamePage.Part(m,120,title));
draw(m);
}),false));
this.fx.RenderTransform=null;
this.fx.ClipToBounds=false;
for(let u of $it($L.ToList($L.Where($L.Cast(this.fx.Children),((q)=>!k0.has(q)))))){this.fx.Children.Remove(u);}
}
 static Hold(m,a,b,c,d){
return GamePage.Ease(GamePage.Part(m,a,b))*(1-GamePage.Ease(GamePage.Part(m,c,d)));
}
 Quake(move,m,at,ms,power){
let x=GamePage.Part(m,at,at+ms);
move(x<=0||x>=1?0:Math.sin(x*38)*power*(1-x));
}
 async FxJoin(e,who,dead){
let f=e.Factions[0];
let red=f===Faction.Lurker;
let hot=red?"#FF5A42":"#4D9BFF",goal=red?"紅色":"藍色";
let rnd=new Random();
let ms=5400,hit=2000;
this.Begin(red?"#C0301010":"#C0101E38","#FA05070A");
let m0=new Point(GamePage.Mid.X,GamePage.Mid.Y-92),home=this.SeatPos(e.Seat),from=this.SeatPos(e.Target);
let H=345;
let N=46;
let ph=rnd.NextDouble()*6;
let tear=$L.ToArray($L.Select($L.Range(0,47),((i)=>{
let k=i/46;
return new Point(230*(1-k),122+112*k+15*Math.sin(k*7+ph)+7*Math.sin(k*19+ph*2)+rnd.Next((-35),36)/10);
})));
let fray=$L.ToArray($L.Select(tear,((q,i)=>5+4*Math.abs(Math.sin(i*0.9+ph))+rnd.Next(0,40)/10)));
let edge=((f2)=>$T.String_Join(" ",$L.Select($L.Range(0,47),((i)=>"L"+$s(GamePage.P(tear[i].X))+","+$s(GamePage.P(tear[i].Y+f2(i)))))));
let half=((d,core)=>{
let g=$init(new Canvas(),$o1=>{$o1.Width=230;$o1.Height=H;});
if(core!=null){
g.Children.Add($init(new Path(),$o1=>{$o1.Data=Geometry.Parse(core);$o1.Fill=Theme.B("#CFC3A6");}));
}
let i=CardArt.Identity(Faction.Bystander,230);
i.Clip=Geometry.Parse(d);
g.Children.Add(i);
return g;
});
let ray=this.Hid($init(new Grid(),$o1=>{$o1.Width=1500;$o1.Height=1500;{let $p2=$o1.Children;$p2.Add(CardArt.Shape($T.String_Join(" ",$L.Select($L.Range(0,14),((i)=>{
let a=i*3.1415926535897931/7,b=a+0.17;
return "M50,50 L"+$s(GamePage.P(50+50*Math.cos(a)))+","+$s(GamePage.P(50+50*Math.sin(a)))+" L"+$s(GamePage.P(50+50*Math.cos(b)))+","+$s(GamePage.P(50+50*Math.sin(b)))+"Z";
}))),Theme.B(hot),null,0,1500));}}),m0);
let halo=this.Hid(this.Glow(Theme.B(hot),900),m0);
let soul=this.Hid(CardArt.Identity(f,120),from);
let l=this.Hid(half("M0,0 L230,0 "+$s(edge(((k)=>0)))+"Z",null),m0);
let bottom="M0,"+$s(GamePage.P(H))+" L230,"+$s(GamePage.P(H))+" ";
let r=this.Hid(half($s(bottom)+$s(edge(((k)=>fray[k])))+"Z",$s(bottom)+$s(edge(((k)=>0)))+"Z"),m0);
let whole=this.Hid(CardArt.Identity(Faction.Bystander,230),m0);
let scrap=this.Bits(26,rnd,((i2)=>$init(new Rectangle(),$o1=>{$o1.Width=3+i2%4*3;$o1.Height=2+i2%3*2;$o1.Fill=Theme.B(i2%3===0?"#CFC3A6":"#9A7430");})));
let bits=this.Bits(54,rnd,((i)=>$init(new Rectangle(),$o1=>{$o1.Width=4+i%5*3;$o1.Height=3+i%4*2;$o1.Fill=Theme.B(i%3===0?"#FFE9C0":hot);})));
let ring=$L.ToArray($L.Select($L.Range(0,3),((i)=>this.Hid($init(new Ellipse(),$o1=>{$o1.Width=420;$o1.Height=420;$o1.Stroke=Theme.B(i===1?"#FFF3D8":hot);$o1.StrokeThickness=9-i*2;}),m0))));
let card=this.Hid(CardArt.Identity(f,250),m0);
let flash=this.Cover(Theme.B(red?"#FFD9CF":"#D6E8FF"));
let bar=this.Hid($init(new Rectangle(),$o1=>{$o1.Width=2200;$o1.Height=170;$o1.Fill=new LinearGradientBrush($init(new GradientStopCollection(),$o2=>{$o2.Add(new GradientStop(GamePage.Hex("#00000000"),0));$o2.Add(new GradientStop(GamePage.Hex(red?"#F08A1A10":"#F0123F7C"),0.25));$o2.Add(new GradientStop(GamePage.Hex(red?"#F08A1A10":"#F0123F7C"),0.75));$o2.Add(new GradientStop(GamePage.Hex("#00000000"),1));}),new Point(0,0),new Point(1,0));}),new Point(GamePage.Mid.X,GamePage.Mid.Y+212));
let line=((s,z,b)=>{
let x=Theme.Text(s,z,b,true);
x.TextWrapping=TextWrapping.NoWrap;
x.TextAlignment=TextAlignment.Center;
return x;
});
let top=this.Hid(line($s(dead)+"死亡，"+$s(who)+"決定……",26,Theme.Paper),new Point(GamePage.Mid.X,GamePage.Mid.Y+132));
let big=this.Hid(line("換陣營！"+$s(who)+"加入"+$s(Names.Of$3(f)),50,Theme.Paper),new Point(GamePage.Mid.X,GamePage.Mid.Y+190));
let sub=this.Hid(line("放棄機密任務，改為集滿 3 張"+$s(goal)+"情報獲勝",24,Theme.B("#FFE2A0")),new Point(GamePage.Mid.X,GamePage.Mid.Y+250));
let cue=$L.ToList($L.Select(["200:特效_心跳","900:特效_心跳重","1110:特效_撕裂","1990:換陣營"],((x)=>$T.String_Split(x,[":"]))));
let next=0;
let k0=this.keep;
let nt=this.night;
this.fx.ClipToBounds=true;
let shake=new TranslateTransform();
this.fx.RenderTransform=shake;
(await Anim.Run(5400,((x)=>{
let m=x*5400,end=1-GamePage.Ease(GamePage.Part(m,4900,5400)),t=Math.max(0,m-2000)/1000;
while(next<cue.length&&m>=$T.Double_Parse(cue[next][0])){GamePage.Play1(cue[next++][1]);}
nt.Opacity=GamePage.Ease(GamePage.Part(m,0,350))*end;
top.Fade(GamePage.Hold(m,250,550,1250,1450));
let up=GamePage.Ease(GamePage.Part(m,150,650)),rip=GamePage.Ease(GamePage.Part(m,1120,1420)),split=GamePage.Part(m,1400,2250),jig=m<1380?Math.sin(m/17)*7*GamePage.Part(m,800,1380):0;
let at=GamePage.Lerp(home,m0,up);
l.At(new Point(at.X+jig+rip*6+split*190,at.Y-rip*12-split*60+split*split*320));
r.At(new Point(at.X+jig-rip*5-split*190,at.Y+rip*9+split*40+split*split*380));
l.Rot((-7)*rip+split*52);
r.Rot(4*rip-split*42);
whole.At(new Point(at.X+jig,at.Y));
whole.Scale(0.3+0.7*up);
whole.Fade(m<1120?up:0);
for(let q of $it([l,r])){
q.Scale(0.3+0.7*up);
q.Fade(up*(1-GamePage.Part(m,1900,2250)));
}
for(let b of $it(scrap)){
let k=GamePage.Part(m,1150+260*b.P,2000+260*b.P);
let q0=tear[Math.trunc((b.P*46))];
b.S.At(new Point(m0.X-115+q0.X+Math.cos(b.A)*90*k*b.V,m0.Y-H/2+q0.Y-60*k*b.V+330*k*k));
b.S.Rot(b.W*57+620*k*b.V);
b.S.Fade(k>0?1-k:0);
}
let s0=GamePage.Ease(GamePage.Part(m,500,1300));
soul.At(GamePage.Arc(from,new Point(m0.X,m0.Y-20),s0,90));
soul.Scale(0.8+0.5*s0);
soul.Fade(0.75*GamePage.Ease(GamePage.Part(m,450,750))*(1-GamePage.Part(m,1150,1380)));
let slam=GamePage.Part(m,1720,2000),fly=GamePage.Ease(GamePage.Part(m,4840,5360));
card.At(GamePage.Lerp(m0,home,fly));
card.Scale((m<2000?3.1-2.1*slam*slam:1+0.05*Math.sin(t*2.4))*(1-0.78*fly));
card.Rot(m<2000?(-14)*(1-slam):0);
card.Fade(GamePage.Part(m,1720,1800)*(1-GamePage.Part(m,5310,5400)));
flash.Opacity=m<2000?0:0.75*(1-GamePage.Part(m,2000,2340));
let live=m<2000?0:end;
halo.Fade(live*(0.55+0.12*Math.sin(t*5)));
ray.Fade(live*0.16*GamePage.Part(m,2000,2200));
ray.Rot(t*14);
for(let i=0;i<3;i++){
let k=GamePage.Part(m,2000+i*130,2800+i*130);
ring[i].Scale(0.4+2.6*GamePage.Ease(k));
ring[i].Fade(m<2000+i*130?0:0.95*(1-k));
}
for(let b of $it(bits)){
let k=GamePage.Part(m,2000,2900+1300*b.P),d=120+560*b.V*GamePage.Ease(k);
b.S.At(new Point(m0.X+Math.cos(b.A)*d,m0.Y+Math.sin(b.A)*d*0.75+190*k*k));
b.S.Rot(b.W*57+500*k*b.V);
b.S.Fade(m<2000?0:(1-k)*end);
}
let w=GamePage.Ease(GamePage.Part(m,2180,2430))*end;
bar.Fade(w);
bar.ScaleX(w,1);
big.Fade(w);
big.Scale(1.5-0.5*GamePage.Ease(GamePage.Part(m,2180,2430)));
sub.Fade(GamePage.Ease(GamePage.Part(m,2480,2750))*end);
let z=GamePage.Part(m,2000,2620);
shake.X=z<=0||z>=1?0:Math.sin(z*46)*17*(1-z);
shake.Y=z<=0||z>=1?0:Math.cos(z*39)*13*(1-z);
}),false));
this.fx.RenderTransform=null;
this.fx.ClipToBounds=false;
for(let u of $it($L.ToList($L.Where($L.Cast(this.fx.Children),((q)=>!k0.has(q)))))){this.fx.Children.Remove(u);}
(await Task.WhenAll([this.Ring(home,Theme.B(hot),330,700),this.Bubble(e.Seat,"加入"+$s(Names.Of$3(f)),Theme.Of$2(f),1100)]));
}
 static P(x){
return $T.Double_ToString(x,"0.##",CultureInfo.InvariantCulture);
}
 FxCipher(e,who){
this.Begin("#D8061A18","#F4020A0A");
let rnd=new Random();
let set="0123456789ABCDEF#*+-=/:?ZQXWN";
let cols=Math.trunc((GamePage.TW/49))+1,rows=24;
let last=(-1);
let line=$L.ToArray($L.Select($L.Range(0,cols),((i)=>{
let t=Theme.Text("",21,Theme.B(i%4===0?"#9FF5D8":i%2===0?"#3FB894":"#237A66"),i%4===0);
t.FontFamily=Theme.Mono;
t.TextWrapping=TextWrapping.NoWrap;
t.LineHeight=36;
t.Opacity=0;
Theme.At(t,12+i*49,0,this.fx);
return t;
})));
let ch=$L.ToArray($L.Select(line,((x)=>$L.ToArray($L.Select($L.Range(0,rows),((i)=>"0123456789ABCDEF#*+-=/:?ZQXWN"[rnd.Next("0123456789ABCDEF#*+-=/:?ZQXWN".length)]))))));
let card=this.Hid(CardArt.Back(190),GamePage.Mid);
let halo=this.Hid(this.Glow(Theme.B("#4FE0B4"),520),GamePage.Mid);
let body=this.Hid(GamePage.Vec(220,["M22,46 H78 V92 C78,95 76,97 73,97 H27 C24,97 22,95 22,92Z|#D3A94F|#FFF0C4|2","M50,62 a7,7 0 0 1 4,13 L56,86 H44 L46,75 a7,7 0 0 1 4,-13Z|#2A1E0A"]),GamePage.Mid);
let bow=this.Hid(GamePage.Vec(220,["M32,48 V30 C32,6 68,6 68,30 V48|-|#E8D9B0|8"]),GamePage.Mid);
let ring=this.Hid($init(new Ellipse(),$o1=>{$o1.Width=260;$o1.Height=260;$o1.Stroke=Theme.B("#9FF5D8");$o1.StrokeThickness=5;}),GamePage.Mid);
return this.Go(e,who,3000,1350,"200:特效_加密",((m)=>{
let frz=GamePage.Part(m,1900,1960);
if(m-last>62&&frz<1){
last=m;
for(let i=0;i<cols;i++){
for(let k=0;k<6;k++){ch[i][rnd.Next(rows)]="0123456789ABCDEF#*+-=/:?ZQXWN"[rnd.Next("0123456789ABCDEF#*+-=/:?ZQXWN".length)];}
line[i].Text=$T.String_Join("\n",ch[i]);
}
}
for(let i=0;i<cols;i++){line[i].Opacity=Math.min(1,GamePage.Part(m,60+i*23%400,420+i*23%400))*(0.55+0.25*Math.sin(m/120+i*1.7))*(1-GamePage.Ease(GamePage.Part(m,2250+Math.abs(i-11)*22,2600+Math.abs(i-11)*22)));}
let k1=GamePage.Hold(m,1250,1480,2500,2850);
card.Fade(k1);
halo.Fade(0.5*k1);
let d=GamePage.Part(m,1620,1900);
d=d*d;
body.Fade(GamePage.Part(m,1620,1700)*k1);
bow.Fade(GamePage.Part(m,1620,1700)*k1);
body.At(new Point(GamePage.Mid.X,GamePage.Mid.Y-260*(1-d)+20));
bow.At(new Point(GamePage.Mid.X,GamePage.Mid.Y-260*(1-d)+20-26*(1-GamePage.Part(m,1900,1960))));
let r=GamePage.Part(m,1930,2400);
ring.Fade(r>0?1-r:0);
ring.Scale(0.5+1.5*r);
this.Quake(((o)=>card.At(new Point(GamePage.Mid.X+o,GamePage.Mid.Y))),m,1930,300,9);
}));
}
 FxShowdown(e,who){
this.Begin("#C0241A10","#F00A0705");
let rnd=new Random();
let a=this.SeatPos(e.Seat),b=this.SeatPos(e.Target),ca=new Point(GamePage.Mid.X-130,GamePage.Mid.Y),cb=new Point(GamePage.Mid.X+130,GamePage.Mid.Y);
let desk=this.Hid(this.Glow(Theme.B("#8A5C34"),1500),GamePage.Mid);
let crack=this.Hid((CardArt.Art("特效_震裂",1420,1079)??new Canvas()),GamePage.Mid);
let dust=this.Bits(14,rnd,((i)=>GamePage.Smoke(200)));
let l=this.Hid(CardArt.IdBack(210),a);
let r=this.Hid(CardArt.IdBack(210),b);
let chips=this.Bits(22,rnd,((i)=>$init(new Rectangle(),$o1=>{$o1.Width=5+i%4*3;$o1.Height=3+i%3;$o1.Fill=Theme.B(i%2===0?"#B98A55":"#6E4B2A");})));
let flash=this.Cover(Theme.B("#FFE9C0"));
return this.Go(e,who,2900,1150,"1180:特效_甩牌 1780:特效_攤牌",((m)=>{
let f=GamePage.Ease(GamePage.Part(m,1170,1560)),d=GamePage.Part(m,1600,1780),hit=GamePage.Part(m,1780,2640);
d=d*d*d;
let k=(0.4+1.15*f)*(1-0.36*d);
for(let q of $it([({S:l,P:a,C:ca,R:(-9)}),({S:r,P:b,C:cb,R:8})])){
let q1=q;
q1.S.Fade(GamePage.Part(m,1170,1250)*(1-GamePage.Part(m,2600,2880)));
q1.S.Scale(k*0.88);
let p=GamePage.Arc(q1.P,q1.C,f,90);
this.Quake(((o)=>q1.S.At(new Point(p.X,p.Y+o))),m,1780,380,12);
q1.S.Rot(q1.R*f+20*(1-f)*Math.sign(q1.R));
}
desk.Fade(0.8*GamePage.Ease(GamePage.Part(m,1150,1450))*(1-GamePage.Part(m,2550,2880)));
crack.Fade(hit>0?1*(1-GamePage.Part(m,2450,2850)):0);
crack.Scale(0.55+0.45*GamePage.Ease(hit*6));
flash.Opacity=hit>0?0.3*(1-GamePage.Part(m,1780,1930)):0;
for(let i=0;i<dust.length;i++){
let q=dust[i];
let g=i*3.1415926535897931*2/dust.length,z=1-Math.pow(1-hit,3);
q.S.At(new Point(GamePage.Mid.X+Math.cos(g)*(150+300*z),GamePage.Mid.Y+Math.sin(g)*(110+170*z)));
q.S.Scale(0.4+1.2*z);
q.S.Fade(hit>0?0.62*(1-hit):0);
q.S.Rot(q.W*50+hit*30);
}
for(let q of $it(chips)){
q.S.At(new Point(GamePage.Mid.X+Math.cos(q.A)*(120+330*hit*q.V),GamePage.Mid.Y+Math.sin(q.A)*90-210*hit*q.V+420*hit*hit));
q.S.Rot(900*hit*q.V);
q.S.Fade(hit>0?1-hit:0);
}
}));
}
 FxWine(e,who){
this.Begin("#CC2A0A12","#F4080204");
let rnd=new Random();
let t=this.SeatPos(e.Target),c=new Point(GamePage.Mid.X,GamePage.Mid.Y+20);
let glass=this.Hid($init(new Grid(),$o1=>{{let $p2=$o1.Children;$p2.Add(GamePage.Vec(300,["M31,24 C40,28 60,28 69,24 C70,42 64,51 50,53 C36,51 30,42 31,24Z|#A3142C","M31,24 C40,20 60,20 69,24 C60,28 40,28 31,24Z|#D2344C","M30,5 C40,2 60,2 70,5 C73,34 66,52 53,55 L52,86 C60,88 67,90 68,94 L32,94 C33,90 40,88 48,86 L47,55 C34,52 27,34 30,5Z|#26E8F4FF|#B0FFFFFF|1.6","M36,10 C34,26 36,38 42,46|-|#90FFFFFF|2.4"]));}}),c);
let shard=this.Bits(24,rnd,((i)=>{
let z=62+rnd.Next(74);
return (CardArt.Art("特效_玻璃片"+(i%6+1),z,z)??$init(new Canvas(),$o1=>{$o1.Width=z;$o1.Height=z;}));
}));
let drop=this.Bits(54,rnd,((i)=>$init(new Ellipse(),$o1=>{$o1.Width=7+i%6*3;$o1.Height=7+i%6*3;$o1.Fill=Theme.B(i%3===0?"#C0213A":"#8C1026");})));
let ink=this.Bits(54,rnd,((i)=>$init(new Ellipse(),$o1=>{$o1.Width=7+i%6*3;$o1.Height=7+i%6*3;$o1.Fill=Theme.B(i%4===0?"#3A0A16":"#0C0407");})));
let blob="M50,10 C60,2 66,18 76,16 C90,14 84,32 94,40 C100,50 86,56 88,68 C90,82 74,78 66,88 C58,98 50,84 40,90 C28,96 28,80 16,76 C2,72 14,58 6,48 C2,34 18,36 20,24 C24,10 40,20 50,10Z";
let wet0=new Point(t.X,Math.max(t.Y+30,175));
let pour="M18,30 C24,12 44,18 56,12 C72,6 90,16 92,32 C94,44 82,46 84,54 C86,62 80,66 78,60 C76,54 70,56 70,64 C70,78 72,88 66,90 C60,90 62,76 60,68 C58,60 50,62 48,70 C47,78 42,80 41,72 C40,62 30,62 22,56 C10,50 12,40 18,30Z";
let halo=this.Hid(this.Glow(Theme.B("#FF3A5A"),640),wet0);
let wash=((c1,c2)=>$init(new RadialGradientBrush(),$o1=>{{let $p2=$o1.GradientStops;$p2.Add(new GradientStop(c1,0));$p2.Add(new GradientStop(c1,0.42));$p2.Add(new GradientStop(c2,0.86));}}));
let soaked=this.Hid(this.Prey(e.Target,176),new Point(wet0.X,wet0.Y-14));
let under=this.Hid($init(new Grid(),$o1=>{$o1.Width=450;$o1.Height=450;{let $p2=$o1.Children;$p2.Add(CardArt.Shape("M18,30 C24,12 44,18 56,12 C72,6 90,16 92,32 C94,44 82,46 84,54 C86,62 80,66 78,60 C76,54 70,56 70,64 C70,78 72,88 66,90 C60,90 62,76 60,68 C58,60 50,62 48,70 C47,78 42,80 41,72 C40,62 30,62 22,56 C10,50 12,40 18,30Z",wash(GamePage.Hex("#00240208"),GamePage.Hex("#E0240208")),null,0,450));}}),wet0);
let splat=this.Hid($init(new Grid(),$o1=>{$o1.Width=420;$o1.Height=420;{let $p2=$o1.Children;$p2.Add(CardArt.Shape("M18,30 C24,12 44,18 56,12 C72,6 90,16 92,32 C94,44 82,46 84,54 C86,62 80,66 78,60 C76,54 70,56 70,64 C70,78 72,88 66,90 C60,90 62,76 60,68 C58,60 50,62 48,70 C47,78 42,80 41,72 C40,62 30,62 22,56 C10,50 12,40 18,30Z",wash(GamePage.Hex("#58C01438"),GamePage.Hex("#F2A30E30")),Theme.B("#FF8AA0"),1.1,420));$p2.Add(GamePage.Vec(420,["M31,29 C37,23 47,26 56,22 M66,19 C73,18 79,22 81,27 M66,70 C66,76 67,80 66,84|-|#E8FFC4D0|2.2"]));}}),wet0);
let ripple=this.Hid($init(new Ellipse(),$o1=>{$o1.Width=420;$o1.Height=420;$o1.Stroke=Theme.B("#FF8098");$o1.StrokeThickness=7;}),wet0);
let drip=this.Bits(14,rnd,((i)=>$init(new Ellipse(),$o1=>{$o1.Width=12+i%4*6;$o1.Height=12+i%4*6;$o1.Fill=Theme.B("#D02848");$o1.Stroke=Theme.B("#FF8098");$o1.StrokeThickness=1.5;})));
let floor=c.Y+30;
return this.Go(e,who,3900,1300,"1560:勝利_碎裂 2250:特效_水滴 2420:特效_水滴",((m)=>{
let fall=GamePage.Part(m,1180,1560),hit=GamePage.Part(m,1560,2050),go=GamePage.Part(m,2000,2480);
glass.At(new Point(c.X+20*(1-fall),floor-620*(1-fall*fall)));
glass.Rot((-28)+46*fall);
glass.Fade(m>1180&&m<1565?1:0);
let y=1-Math.pow(1-hit,2.4);
for(let q of $it(shard)){
q.S.At(new Point(c.X+Math.cos(q.A)*380*q.V*y,floor+Math.sin(q.A)*210*y-90*Math.sin(hit*3.1)+220*hit*hit));
q.S.Rot(q.W*57+540*hit*q.V);
q.S.Fade(hit>0?1-GamePage.Part(m,1850,2200):0);
}
for(let i=0;i<drop.length;i++){
let q=drop[i];
let x=GamePage.Ease(Math.max(0,Math.min(1,go*1.5-q.P*0.5))),px=c.X+Math.cos(q.A)*(40+260*q.R)*y,py=floor+Math.sin(q.A)*(26+120*q.R)*y-70*q.V*Math.sin(hit*3.14);
let p=GamePage.Arc(new Point(px,py),new Point(wet0.X+Math.cos(q.A)*60,wet0.Y+Math.sin(q.A)*30),x,110*q.V);
let dye=GamePage.Part(m,1750,2050),on=hit>0?1-GamePage.Part(x,0.9,1):0;
q.S.At(p);
ink[i].S.At(p);
q.S.Fade(on*(1-dye));
ink[i].S.Fade(on*dye);
ink[i].S.Scale(1.15);
}
let wet=GamePage.Rush(m,2260,2620),dry=1-GamePage.Ease(GamePage.Part(m,3450,3800)),beat=1+0.03*Math.sin(m/140);
halo.Fade(m>2240?(0.55+0.2*Math.sin(m/150))*dry:0);
soaked.Fade(GamePage.Ease(GamePage.Part(m,2000,2260))*dry);
soaked.Rot(m>2260?3*Math.sin(m/45)*(1-GamePage.Part(m,2260,2700)):0);
under.Fade(m>2260?dry:0);
under.Scale((0.25+0.8*wet)*beat);
splat.Fade(m>2260?dry:0);
splat.Scale((0.25+0.75*wet)*beat);
let rp=GamePage.Part(m,2300,2950);
ripple.Fade(rp>0?1-rp:0);
ripple.Scale(0.3+1.1*GamePage.Ease(rp));
for(let q of $it(drip)){
let z=GamePage.Rush(m,2280,2700);
q.S.At(new Point(wet0.X+Math.cos(q.A)*(150+130*q.V)*z,wet0.Y+Math.sin(q.A)*(110+80*q.V)*z));
q.S.Fade(m>2280?dry:0);
q.S.Scale(0.5+0.5*z);
}
}));
}
 FxWall(e,who){
this.Begin("#F0140E0C","#FF080505");
let rnd=new Random();
let wall=this.Full("特效_磚牆");
let h=new Point(GamePage.Mid.X-250,250);
let c=new Point(GamePage.Mid.X+110,560);
let rough="M48,6 L62,12 L74,8 L82,26 L95,38 L88,54 L94,72 L76,80 L64,95 L48,88 L32,94 L22,78 L6,66 L12,48 L5,32 L24,22 L30,8Z";
let beam=this.Hid(GamePage.Sized(760,560,$init(new Path(),$o1=>{$o1.Data=Geometry.Parse("M50,0 L760,270 L330,560 L0,60Z");$o1.Fill=new LinearGradientBrush(Color.FromArgb(200,255,232,170),Color.FromArgb(0,255,226,150),new Point(0.02,0.05),new Point(0.64,0.68));})),new Point(h.X+360,h.Y+256));
let pool=this.Hid(this.Glow(Theme.B("#FFE2A0"),760),c);
let cards=$L.ToArray($L.Select($L.Range(0,5),((i)=>this.Hid(CardArt.Back(118),new Point(c.X+(i-2)*138,c.Y)))));
let hole=this.Hid(GamePage.Vec(170,[$s("M48,6 L62,12 L74,8 L82,26 L95,38 L88,54 L94,72 L76,80 L64,95 L48,88 L32,94 L22,78 L6,66 L12,48 L5,32 L24,22 L30,8Z")+"|#FFF3CC|#6A4A34|6"]),h);
let halo=this.Hid(this.Glow(Theme.B("#FFE9B0"),420),h);
let chip=this.Bits(20,rnd,((i)=>GamePage.Vec(12+rnd.Next(20),["M10,20 L80,4 L96,60 L50,96 L4,70Z|"+$s((i%3===0?"#8C5646":i%3===1?"#5E3A30":"#3A2822"))])));
let dust=this.Bits(6,rnd,((i)=>GamePage.Smoke(160)));
let mote=this.Bits(22,rnd,((i)=>$init(new Ellipse(),$o1=>{$o1.Width=3;$o1.Height=3;$o1.Fill=Theme.B("#FFF3CC");})));
return this.Go(e,who,3300,1300,"1010:特效_腳步 1190:特效_腳步 1380:特效_拍桌 2350:抽牌",((m)=>{
let end=1-GamePage.Part(m,2950,3280),open=GamePage.Ease(GamePage.Part(m,1390,1560)),x=GamePage.Part(m,1390,2100);
wall.Opacity=GamePage.Part(m,0,320)*end;
for(let k of $it([900,1120,1390])){this.Quake(((o)=>{
if(o!==0){Canvas.SetTop(wall,o*0.6);}
}),m,k,160,7);}
hole.Fade(open*end);
hole.Scale(open);
halo.Fade(0.85*open*end);
beam.Fade(GamePage.Ease(GamePage.Part(m,1480,1900))*end*(0.92+0.08*Math.sin(m/90)));
pool.Fade(0.5*GamePage.Ease(GamePage.Part(m,1600,2000))*end);
for(let q of $it(chip)){
q.S.At(new Point(h.X+Math.cos(q.A)*190*x*q.V,h.Y+Math.sin(q.A)*80*x+560*x*x));
q.S.Rot(700*x*q.V);
q.S.Fade(x>0?1-x:0);
}
for(let q of $it(dust)){
q.S.At(new Point(h.X+Math.cos(q.A)*110*x,h.Y+Math.sin(q.A)*80*x+40*x));
q.S.Scale(0.5+1.1*x);
q.S.Fade(x>0?0.5*(1-x):0);
}
for(let q of $it(mote)){
let z=(m/2400*q.V+q.P)%1;
q.S.At(new Point(h.X+60+z*460+Math.sin(z*8+q.W)*24,h.Y+40+z*(120+260*q.R)));
q.S.Fade(0.8*Math.sin(z*3.1415926535897931)*GamePage.Part(m,1700,2000)*end);
}
for(let i=0;i<5;i++){
let k=GamePage.Ease(GamePage.Part(m,1620+i*70,1900+i*70)),up=i===2?GamePage.Ease(GamePage.Part(m,2350,2650)):0;
cards[i].Fade(k*end);
cards[i].At(new Point(c.X+(i-2)*138,c.Y+60*(1-k)-74*up));
cards[i].Scale(1+0.28*up);
cards[i].Rot((i-2)*3*(1-up));
}
}),60);
}
 FxSlash(e,who){
this.Begin("#D0220A0C","#FA060203");
let rnd=new Random();
let t=this.SeatPos(e.Target),c=new Point(GamePage.Mid.X,430);
let W=340,H=510,Hit=1960,Ang=(-24);
let tan=Math.tan((-0.41887902047863906));
let inv=CultureInfo.InvariantCulture;
let n=((x)=>$T.Double_ToString(x,"0.0",inv));
let yl=255-tan*340/2,yr=255+tan*340/2;
let half=((d)=>{
let g=$init(new Canvas(),$o1=>{$o1.Width=340;$o1.Height=510;$o1.Clip=Geometry.Parse(d);});
g.Children.Add(this.Prey(e.Target,340));
return g;
});
let glow=this.Hid(this.Glow(Theme.B("#D01828"),1150),c);
let whole=this.Hid(this.Prey(e.Target,340),t);
let up=this.Hid(half("M-10,-10 L"+$s(n(350))+",-10 L"+$s(n(350))+","+$s(n(yr+tan*10))+" L-10,"+$s(n(yl-tan*10))+"Z"),c);
let low=this.Hid(half("M-10,"+$s(n(yl-tan*10))+" L"+$s(n(350))+","+$s(n(yr+tan*10))+" L"+$s(n(350))+","+$s(n(520))+" L-10,"+$s(n(520))+"Z"),c);
let dark=this.Cover(Theme.B("#FF040203"));
let edge=this.Hid($init(new Rectangle(),$o1=>{$o1.Width=620;$o1.Height=3;$o1.Fill=new LinearGradientBrush($init(new GradientStopCollection(),$o2=>{$o2.Add(new GradientStop(Color.FromArgb(0,255,90,90),0));$o2.Add(new GradientStop(Color.FromArgb(255,255,236,226),0.5));$o2.Add(new GradientStop(Color.FromArgb(0,255,90,90),1));}),new Point(0,0),new Point(1,0));}),c);
let cut=this.Hid((CardArt.Art("特效_刀光",1620,346)??$init(new Canvas(),$o1=>{$o1.Width=1620;$o1.Height=346;})),c);
let red=this.Bits(64,rnd,((i)=>$init(new Ellipse(),$o1=>{$o1.Width=3+i%6*2;$o1.Height=3+i%6*2;$o1.Fill=Theme.B(i%4===0?"#FFE0CC":i%4===1?"#FF5040":"#B01020");})));
let flash=this.Cover(Theme.B("#FFFFFF"));
let cos=Math.cos((-0.41887902047863906)),sin=Math.sin((-0.41887902047863906));
let lastX=0;
return this.Go(e,who,3300,1120,"1930:特效_殺意",((m)=>{
let come=GamePage.Ease(GamePage.Part(m,1060,1480)),creep=GamePage.Part(m,1480,1960),a=GamePage.Part(m,1960,2020),gone=GamePage.Part(m,2780,3160);
let done=m>=1990;
whole.Fade(done?0:GamePage.Part(m,1060,1160));
whole.At(GamePage.Arc(t,c,come,50));
whole.Scale(0.24+0.76*come+0.05*creep);
glow.Fade(0.5*come*(1-gone));
dark.Opacity=done?0:0.62*GamePage.Ease(GamePage.Part(m,1640,1900));
let gl=GamePage.Part(m,1700,1960);
edge.Fade(done?0:0.9*gl);
edge.Rot((-24));
edge.ScaleX(gl*gl,1);
let wipe=GamePage.Ease(a),fade=1-GamePage.Part(m,2150,2480);
cut.Fade(m>=1960?fade:0);
cut.Rot((-24));
cut.ScaleX(0.12+0.88*wipe,(0.75+0.5*wipe)*(0.25+0.75*fade));
cut.At(new Point(c.X-cos*560*(1-wipe),c.Y-sin*560*(1-wipe)));
flash.Opacity=m>=1960?0.75*(1-GamePage.Part(m,1960,2090)):0;
let slip=GamePage.Ease(GamePage.Part(m,2190,2780)),far=slip*78+46*gone,sep=5*GamePage.Part(m,1960,2020)+26*slip;
lastX=m>=1960&&m<2380?Math.sin((m-1960)/11)*13*(1-(m-1960)/420):0;
for(let q of $it([({S:up,D:(-1)}),({S:low,D:1})])){
q.S.Fade(done?1-gone:0);
q.S.Scale(1.05);
q.S.At(new Point(c.X+q.D*(-(cos)*far*0.9-sin*sep)+lastX,c.Y+q.D*(-(sin)*far*0.9+cos*sep)+lastX*0.4+(q.D>0?60*gone:0)));
q.S.Rot(q.D*(-3.5)*slip);
}
let y=GamePage.Part(m,1980,2860),z=1-Math.pow(1-y,2.6);
for(let q of $it(red)){
let along=(q.P-0.5)*520,side=(q.R-0.5)*2;
q.S.At(new Point(c.X+cos*(along+260*z*q.V)-sin*side*190*z,c.Y+sin*(along+260*z*q.V)+cos*side*190*z+170*y*y));
q.S.ScaleX(1+2.2*(1-z),1);
q.S.Rot((-24));
q.S.Fade(y>0?1-y:0);
}
}));
}
 FxLamp(e,who){
this.Begin("#FA050505","#FF010101");
let rnd=new Random();
let top=new Point(GamePage.VX,(-185));
let Len=330;
let man=new Point(GamePage.VX,530);
let N=9;
let First=1500,Gap=170,Dark=3780;
let g=$init(new Canvas(),$o1=>{$o1.Width=1500;$o1.Height=2400;});
g.Children.Add($init(new Path(),$o1=>{$o1.Data=Geometry.Parse("M700,1560 L800,1560 L1290,2400 L210,2400Z");$o1.Fill=new LinearGradientBrush(Color.FromArgb(175,255,236,180),Color.FromArgb(0,255,228,160),new Point(0,0),new Point(0,1));}));
g.Children.Add($init(new Line(),$o1=>{$o1.X1=750;$o1.Y1=1200;$o1.X2=750;$o1.Y2=1510;$o1.Stroke=Theme.B("#2A2A2A");$o1.StrokeThickness=6;}));
Theme.At(GamePage.Vec(170,["M42,14 H58 V34 H42Z|#4A4A4A","M40,32 C22,40 8,58 4,78 H96 C92,58 78,40 60,32Z|#2E3A3A|#7A8A8A|2","M30,78 H70 C68,94 32,94 30,78Z|#FFF6D8"]),665,1470,g);
let pool=this.Hid($init(new Ellipse(),$o1=>{$o1.Width=760;$o1.Height=190;$o1.Fill=new RadialGradientBrush(GamePage.Hex("#B0FFE6A8"),GamePage.Hex("#00FFDE98"));}),new Point(GamePage.VX,770));
let wall=this.Hid(this.Glow(Theme.B("#FFE2A0"),760),man);
let lamp=this.Hid(g,top);
let bulb=this.Hid(this.Glow(Theme.B("#FFF0C0"),340),top);
let shade=this.Hid((CardArt.Art("特效_手術床",426,565)??$init(new Canvas(),$o1=>{$o1.Width=426;$o1.Height=565;})),man);
let tag=$init(new Border(),$o1=>{$o1.Child=Theme.Text(this.NameOf(e.Target),24,Theme.Paper,true);$o1.Background=Theme.B("#C8100C08");$o1.CornerRadius=new CornerRadius(6);$o1.Padding=new Thickness(16,3,16,5);});
let label=this.Hid(tag,new Point(GamePage.VX,832));
let cards=this.Bits(9,rnd,((i)=>CardArt.Back(104)));
let cue="150:特效_吊燈 1250:特效_吊燈 2500:特效_吊燈 "+$s($T.String_Join(" ",$L.Select($L.Range(0,9),((i)=>$s((1500+i*170))+":"+$s((i%4===0?"特效_散牌":"交牌"))))))+" "+$s(3780)+":特效_開關";
return this.Go(e,who,4600,1250,cue,((m)=>{
let on=GamePage.Part(m,60,320)*(m>=3780?0:1),a=Math.sin(m/330)*23,r=a*3.1415926535897931/180,flick=m>1180&&m<1320?0.55+0.45*Math.sin(m/9):1,lit=on*flick;
let b=new Point(top.X-Math.sin(r)*330*1.02,top.Y+Math.cos(r)*330*1.02);
let swing=-(Math.sin(r))*760;
lamp.Fade(lit);
lamp.Rot(a);
bulb.At(b);
bulb.Fade(m>=3780?0.35*(1-GamePage.Part(m,3780,4200)):0.85*lit);
pool.At(new Point(GamePage.VX+swing*0.9,772));
pool.Fade(0.85*lit);
let near=1-Math.min(1,Math.abs(swing)/340);
wall.At(new Point(GamePage.VX+swing*0.35,520));
wall.Fade((0.2+0.35*near)*lit);
let spit=0;
for(let i=0;i<9;i++){
let z=m-1500-i*170;
if(z>0&&z<150){spit=Math.max(spit,1-z/150);}
}
shade.Fade(GamePage.Part(m,1120,1380)*(m>=3780?0:1));
shade.At(new Point(man.X+6*Math.sin(m/13)*spit,man.Y));
shade.Rot(0.9*Math.sin(m/17)*spit);
label.Fade(GamePage.Part(m,1200,1400)*(m>=3780?0:1));
for(let i=0;i<9;i++){
let q=cards[i];
let z=GamePage.Part(m,1500+i*170,1500+i*170+980),dir=i%2===0?(-1):1,far=200+300*q.R;
q.S.At(new Point(GamePage.VX+dir*(160+far*0.95*z),458-430*Math.sin(Math.min(1,z*1.15)*3.1415926535897931*0.62)*(0.6+0.4*q.P)+620*z*z));
q.S.Rot(dir*(20+560*z*q.V));
q.S.ScaleX(0.35+0.65*Math.abs(Math.cos(z*8+q.W)),1);
q.S.Fade(z>0&&m<3840?GamePage.Part(z,0,0.06)*(1-GamePage.Part(z,0.86,1)):0);
}
}));
}
 FxGuns(e,who){
this.Begin("#C02A1408","#F2080402");
let rnd=new Random();
let me=this.SeatPos(e.Seat);
let note=this.Bits(26,rnd,((i)=>{
let g=$init(new Grid(),$o1=>{$o1.Width=74;$o1.Height=34;});
g.Children.Add($init(new Border(),$o1=>{$o1.Background=Theme.B(i%3===0?"#8FA77C":"#A9B98E");$o1.BorderBrush=Theme.B("#4E6244");$o1.BorderThickness=new Thickness(2);}));
g.Children.Add($init(new Ellipse(),$o1=>{$o1.Width=22;$o1.Height=22;$o1.Stroke=Theme.B("#4E6244");$o1.StrokeThickness=2;$o1.HorizontalAlignment=HorizontalAlignment.Center;$o1.VerticalAlignment=VerticalAlignment.Center;}));
return g;
}));
let spots=$L.ToArray($L.Select($L.Range(0,8),((i)=>new Point(i%2===0?90+rnd.Next(300):GamePage.TW-380+rnd.Next(300),90+(Math.trunc(i/2))*170+rnd.Next(70)))));
let hole=$L.ToArray($L.Select(spots,((p)=>this.Hid(GamePage.BulletHole(rnd),p))));
let fire=$L.ToArray($L.Select(spots,((p)=>this.Hid(this.Glow(Theme.B("#FFD27A"),340),p))));
let gl=this.Hid(GamePage.Vec(230,["M2,50 L16,43 L10,28 L26,38 L38,16 L42,37 L68,27 L60,43 L99,50 L60,57 L68,73 L42,63 L38,84 L26,62 L10,72 L16,57Z|#C8FFA63A","M8,50 L24,45 L30,34 L38,44 L72,50 L38,56 L30,66 L24,55Z|#FFF6D8"]),new Point(112,430));
let gr=this.Hid(GamePage.Vec(230,["M2,50 L16,43 L10,28 L26,38 L38,16 L42,37 L68,27 L60,43 L99,50 L60,57 L68,73 L42,63 L38,84 L26,62 L10,72 L16,57Z|#C8FFA63A","M8,50 L24,45 L30,34 L38,44 L72,50 L38,56 L30,66 L24,55Z|#FFF6D8"]),new Point(1028,430));
let shell=this.Bits(16,rnd,((i)=>$init(new Border(),$o1=>{$o1.Width=26;$o1.Height=9;$o1.CornerRadius=new CornerRadius(2,4,4,2);$o1.Background=new LinearGradientBrush(GamePage.Hex("#FFE7A0"),GamePage.Hex("#9A6A20"),new Point(0,0),new Point(0,1));})));
let halo=this.Hid(this.Glow(Theme.B("#FFB14A"),700),me);
let cue=$T.String_Join(" ",$L.Select($L.Range(0,8),((i)=>(1300+i*120)+":勝利_槍響")));
return this.Go(e,who,3100,1300,$s(cue)+" 2500:技能_英雄本色",((m)=>{
for(let q of $it(note)){
let z=GamePage.Part(m,200+q.P*900,2100+q.P*900);
q.S.At(new Point(GamePage.TW*q.R+Math.sin(z*7+q.W)*70,(-50)+960*z));
q.S.Rot(q.W*57+300*z*(q.V-1));
q.S.ScaleX(0.25+0.75*Math.abs(Math.cos(z*8+q.W)),1);
q.S.Fade(z>0&&z<1?0.95*(1-GamePage.Part(m,2700,3000)):0);
}
let l=0,r=0;
for(let i=0;i<8;i++){
let x=m-1300-i*120,o=x<0?0:1-GamePage.Part(x,0,130);
hole[i].Fade(x<0?0:1-GamePage.Part(m,2600,2950));
hole[i].Scale(0.6+0.4*GamePage.Part(x,0,60));
fire[i].Fade(o);
if(i%2===0){l=Math.max(l,o);}
else {r=Math.max(r,o);}
}
gl.Fade(l);
gr.Fade(r);
gl.ScaleX(0.7+0.5*l,0.8+0.3*l);
gr.ScaleX((-0.7)-0.5*r,0.8+0.3*r);
for(let i=0;i<16;i++){
let q=shell[i];
let z=GamePage.Part(m,1310+i*60,2250+i*60);
let left=i%2===0;
q.S.At(new Point((left?130:GamePage.TW-130)+(left?1:(-1))*230*z*q.V,430-260*z*q.V+640*z*z));
q.S.Rot(1100*z*q.V);
q.S.Fade(z>0&&z<1?1:0);
}
let b=GamePage.Part(m,2450,3050);
halo.Fade(0.9*Math.sin(b*3.1415926535897931));
halo.Scale(0.4+0.8*b);
}));
}
 FxArmor(e,who){
this.Begin("#CC0C201A","#F4030807");
let rnd=new Random();
let me=this.SeatPos(e.Seat);
let core=this.Hid(CardArt.RoleCard(Role.Viper,250),GamePage.Mid);
let plates=[];
for(let r=0;r<7;r++){for(let i=0;i<(r%2===0?6:5);i++){
let x=GamePage.Mid.X+(i-(r%2===0?2.5:2))*74,y=GamePage.Mid.Y-190+r*62;
let im=CardArt.Art("特效_鱗甲",92,108);
if(im==null){continue;}
let a=Math.atan2(y-GamePage.Mid.Y,x-GamePage.Mid.X)+(rnd.NextDouble()-0.5)*0.8;
plates.push(({Key:this.Hid($init(new Grid(),$o1=>{$o1.Width=92;$o1.Height=108;{let $p2=$o1.Children;$p2.Add(im);}}),GamePage.Mid),Value:[x,y,a,1260+r*105+rnd.Next(90),(rnd.NextDouble()-0.5)*540]}));
}}
let shine=this.Hid(GamePage.Sized(150,520,$init(new Path(),$o1=>{$o1.Data=Geometry.Parse("M70,0 L150,0 L80,520 L0,520Z");$o1.Fill=Theme.B("#60F0FFF4");})),GamePage.Mid);
let pulse=this.Hid($init(new Ellipse(),$o1=>{$o1.Width=420;$o1.Height=420;$o1.Stroke=Theme.B("#8FE0B8");$o1.StrokeThickness=7;}),me);
let eyes=this.Hid(this.Glow(Theme.B("#9CFF9A"),300),GamePage.Mid);
return this.Go(e,who,3200,1250,"1180:特效_金屬 2480:鎖定",((m)=>{
core.Fade(GamePage.Hold(m,1080,1250,2300,2400));
let go=GamePage.Ease(GamePage.Part(m,2420,2760)),end=1-GamePage.Part(m,2800,3050);
for(let q of $it(plates)){
let d=q.Value;
let x=GamePage.Part(m,d[3]-210,d[3]),y=x*x*x,far=560*(1-y);
let px=d[0]+Math.cos(d[2])*far,py=d[1]+Math.sin(d[2])*far,hit=GamePage.Part(m,d[3],d[3]+120),s=(1.5-0.5*y)*(1+0.1*Math.sin(hit*3.1415926535897931));
q.Key.At(new Point(px+(me.X+(px-GamePage.Mid.X)*0.42-px)*go,py+(me.Y+(py-GamePage.Mid.Y)*0.42-py)*go));
q.Key.Scale(s*(1-0.58*go));
q.Key.Rot(d[4]*(1-y));
q.Key.Fade(GamePage.Part(x,0,0.3)*end);
}
let z=GamePage.Part(m,2120,2400);
shine.At(new Point(GamePage.Mid.X-300+600*z,GamePage.Mid.Y));
shine.Fade(z>0&&z<1?Math.sin(z*3.1415926535897931):0);
eyes.Fade(0.6*GamePage.Hold(m,2100,2200,2350,2500));
let p=GamePage.Part(m,2740,3180);
pulse.Fade(p>0?1-p:0);
pulse.Scale(0.4+0.8*p);
}));
}
 async FxGuard(e,who){
let ms=3500,hit=980;
this.Begin("#C80A1C18","#F8020706");
let rnd=new Random();
let me=this.SeatPos(e.Seat),c=new Point(GamePage.Mid.X,GamePage.Mid.Y-60),at=new Point(c.X+20,c.Y-10),far=new Point(c.X+560,c.Y-330);
let aura=this.Hid(this.Glow(Theme.B("#3FBF8C"),760),c);
let core=this.Hid(CardArt.RoleCard(Role.Viper,220),c);
let plates=[];
for(let r=0;r<6;r++){for(let i=0;i<(r%2===0?5:4);i++){
let x=c.X+(i-(r%2===0?2:1.5))*74,y=c.Y-155+r*62;
let im=CardArt.Art("特效_鱗甲",92,108);
if(im==null){continue;}
plates.push(({Key:this.Hid($init(new Grid(),$o1=>{$o1.Width=92;$o1.Height=108;{let $p2=$o1.Children;$p2.Add(im);}}),c),Value:[x,y,Math.atan2(y-c.Y,x-c.X),560+r*34+rnd.Next(50),Math.sqrt((x-at.X)*(x-at.X)+(y-at.Y)*(y-at.Y))]}));
}}
let red=this.Hid(this.Glow(Theme.B("#E0263A"),420),far);
let trail=$L.ToArray($L.Select($L.Range(0,6),((i)=>this.Hid(CardArt.Front(e.Card,150),far))));
let shot=this.Hid(CardArt.Front(e.Card,150),far);
let W=150,H=W*300/200;
let N=11;
let cut=$L.ToArray($L.Select($L.Range(0,11),((i)=>(i+(rnd.NextDouble()-0.5)*0.55)*3.1415926535897931*2/11)));
let mid=$L.ToArray($L.Select($L.Range(0,11),((i)=>0.34+rnd.NextDouble()*0.24)));
let rim=((a,k)=>{
let dx=Math.cos(a),dy=Math.sin(a),z=Math.min(W/2/Math.max(0.001,Math.abs(dx)),H/2/Math.max(0.001,Math.abs(dy)));
return new Point(W/2+dx*z*k,H/2+dy*z*k);
});
let q2=((q)=>$s(GamePage.P(q.X))+","+$s(GamePage.P(q.Y)));
let shards=[];
for(let i=0;i<11;i++){
let j=(i+1)%11;
let a=cut[i],b=cut[j]+(j===0?6.2831853071795862:0),h=(a+b)/2;
let p1=rim(a,mid[i]),p2=rim(b,mid[j]),o1=rim(a,1),o2=rim(b,1),kink=rim(h,0.62+rnd.NextDouble()*0.12);
let outer="M"+$s(q2(p1))+" L"+$s(q2(o1));
for(let s of $it($L.OrderBy($L.Where($L.SelectMany([Math.atan2(-(H),-(W)),Math.atan2(-(H),W),Math.atan2(H,W),Math.atan2(H,-(W))],((s)=>[s,s+6.2831853071795862])),((s)=>s>a&&s<b)),((s)=>s)))){outer=$s(outer)+" L"+$s(q2(rim(s,1)));}
for(let d of $it(["M"+$s(GamePage.P(W/2))+","+$s(GamePage.P(H/2))+" L"+$s(q2(p1))+" L"+$s(q2(kink))+" L"+$s(q2(p2))+"Z",$s(outer)+" L"+$s(q2(o2))+" L"+$s(q2(p2))+" L"+$s(q2(kink))+"Z"])){
let f=CardArt.Front(e.Card,150);
f.Clip=Geometry.Parse(d);
shards.push($init(new GamePage_Bit(),$o1=>{$o1.S=this.Hid(f,at);$o1.A=h;$o1.R=$T.String_StartsWith(d,outer)?1:0.55;$o1.V=0.7+rnd.NextDouble()*0.7;$o1.W=(rnd.NextDouble()-0.5)*900;$o1.P=rnd.NextDouble();}));
}
}
let burst=this.Hid(this.Glow(Theme.B("#D8FFEA"),620),at);
let ring=$L.ToArray($L.Select($L.Range(0,3),((i)=>this.Hid($init(new Ellipse(),$o1=>{$o1.Width=380;$o1.Height=380;$o1.Stroke=Theme.B(i===1?"#F2FFF8":"#7FE8BC");$o1.StrokeThickness=8-i*2;}),at))));
let spark=this.Bits(46,rnd,((i)=>$init(new Rectangle(),$o1=>{$o1.Width=16+i%5*9;$o1.Height=2+i%3;$o1.Fill=Theme.B(i%3===0?"#FFFFFF":i%3===1?"#FFD98A":"#8FF0C4");})));
let flash=this.Cover(Theme.B("#DFFFF0"));
flash.Opacity=0;
let bar=this.Hid($init(new Rectangle(),$o1=>{$o1.Width=2200;$o1.Height=150;$o1.Fill=new LinearGradientBrush($init(new GradientStopCollection(),$o2=>{$o2.Add(new GradientStop(GamePage.Hex("#00000000"),0));$o2.Add(new GradientStop(GamePage.Hex("#F00F4A38"),0.27));$o2.Add(new GradientStop(GamePage.Hex("#F00F4A38"),0.73));$o2.Add(new GradientStop(GamePage.Hex("#00000000"),1));}),new Point(0,0),new Point(1,0));}),new Point(GamePage.Mid.X,GamePage.Mid.Y+212));
let line=((s,z,b)=>{
let x=Theme.Text(s,z,b,true);
x.TextWrapping=TextWrapping.NoWrap;
x.TextAlignment=TextAlignment.Center;
return x;
});
let big=this.Hid(line("擋下致命一擊！",52,Theme.Paper),new Point(GamePage.Mid.X,GamePage.Mid.Y+194));
let sub=this.Hid(line($s(who)+"的合金裝備生效，沒有死亡",24,Theme.B("#A8F0CE")),new Point(GamePage.Mid.X,GamePage.Mid.Y+250));
let cue=$L.ToList($L.Select(["60:特效_心跳","560:特效_金屬","965:特效_格擋","2900:鎖定"],((x)=>$T.String_Split(x,[":"]))));
let next=0;
let k0=this.keep;
let nt=this.night;
this.fx.ClipToBounds=true;
let shake=new TranslateTransform();
this.fx.RenderTransform=shake;
(await Anim.Run(3500,((x)=>{
let m=x*3500,end=1-GamePage.Ease(GamePage.Part(m,3120,3500)),go=GamePage.Ease(GamePage.Part(m,2780,3160));
while(next<cue.length&&m>=$T.Double_Parse(cue[next][0])){GamePage.Play1(cue[next++][1]);}
nt.Opacity=GamePage.Ease(GamePage.Part(m,0,300))*end;
core.Fade(GamePage.Hold(m,60,320,2650,2850));
core.Scale(0.9+0.1*GamePage.Ease(GamePage.Part(m,60,420)));
aura.Fade(m<980?0.25*GamePage.Part(m,500,980):0.75*(1-GamePage.Part(m,980,2400))+0.18*end);
let fly=GamePage.Part(m,300,980),f2=fly*fly*fly;
let path=((z)=>new Point(far.X+(at.X-far.X)*z,far.Y+(at.Y-far.Y)*z+Math.sin(z*3.1415926535897931)*60));
let live=m<980;
shot.At(path(f2));
shot.Scale(2.2-1.2*f2);
shot.Rot((-200)+200*f2);
shot.Fade(live?GamePage.Part(m,300,420):0);
red.At(path(f2));
red.Scale(1.5-0.5*f2);
red.Fade(live?0.8*GamePage.Part(m,300,520):0);
for(let i=0;i<trail.length;i++){
let z=Math.max(0,GamePage.Part(m-(i+1)*20,300,980));
z=z*z*z;
trail[i].At(path(z));
trail[i].Scale(2.2-1.2*z);
trail[i].Rot((-200)+200*z);
trail[i].Fade(live&&fly>0.45?0.3-0.045*i:0);
}
for(let q of $it(plates)){
let d=q.Value;
let y=GamePage.Part(m,d[3]-190,d[3]),e3=y*y*y,off=480*(1-e3),w=GamePage.Part(m,980+d[4]*1.1,980+d[4]*1.1+420),kick=w>0&&w<1?Math.sin(w*3.1415926535897931*3)*(1-w)*(1-d[4]/420):0;
let px=d[0]+Math.cos(d[2])*off+(d[0]-at.X)*0.16*kick,py=d[1]+Math.sin(d[2])*off+(d[1]-at.Y)*0.16*kick;
q.Key.At(new Point(px+(me.X+(px-c.X)*0.36-px)*go,py+(me.Y+(py-c.Y)*0.36-py)*go));
q.Key.Scale((1.4-0.4*e3-0.14*kick)*(1-0.64*go));
q.Key.Rot(kick*9);
q.Key.Fade(GamePage.Part(y,0,0.3)*(1-GamePage.Part(m,3160,3400))*(0.94+0.06*kick));
}
let t=Math.max(0,m-980)/1000;
for(let b of $it(shards)){
let v=(430*b.V*b.R)*(1-Math.exp((-2.6)*t));
b.S.At(new Point(at.X+Math.cos(b.A)*v+130*t,at.Y+Math.sin(b.A)*v*0.8-40*t+430*t*t));
b.S.Rot(b.W*t);
b.S.Scale(1-0.12*Math.min(1,t));
b.S.Fade(live?0:1-GamePage.Part(m,1730+350*b.P,2230+350*b.P));
}
for(let b of $it(spark)){
let k=GamePage.Part(m,980,1400+620*b.P),v=60+520*b.V*GamePage.Ease(k);
b.S.At(new Point(at.X+Math.cos(b.A)*v,at.Y+Math.sin(b.A)*v*0.85+150*k*k));
b.S.Rot(b.A*57.3);
b.S.ScaleX(1.3-k,1);
b.S.Fade(live?0:1-k);
}
flash.Opacity=live?0:0.5*(1-GamePage.Part(m,980,1150));
burst.Fade(live?0:1-GamePage.Part(m,980,1600));
burst.Scale(0.6+0.9*GamePage.Part(m,980,1280));
for(let i=0;i<3;i++){
let k=GamePage.Part(m,980+i*110,1680+i*110);
ring[i].Scale(0.25+2.3*GamePage.Ease(k));
ring[i].Fade(m<980+i*110?0:0.95*(1-k));
}
let s1=GamePage.Ease(GamePage.Part(m,1240,1460))*(1-GamePage.Ease(GamePage.Part(m,2780,3080)));
bar.Fade(s1);
bar.ScaleX(s1,1);
big.Fade(s1);
big.Scale(1.6-0.6*GamePage.Ease(GamePage.Part(m,1240,1460)));
sub.Fade(GamePage.Ease(GamePage.Part(m,1460,1700))*(1-GamePage.Ease(GamePage.Part(m,2780,3080))));
let sh=GamePage.Part(m,980,1540);
shake.X=sh<=0||sh>=1?0:Math.sin(sh*44)*16*(1-sh);
shake.Y=sh<=0||sh>=1?0:Math.cos(sh*37)*11*(1-sh);
}),false));
this.fx.RenderTransform=null;
this.fx.ClipToBounds=false;
for(let u of $it($L.ToList($L.Where($L.Cast(this.fx.Children),((q)=>!k0.has(q)))))){this.fx.Children.Remove(u);}
(await Task.WhenAll([this.Ring(me,Theme.B("#8FE0B8"),330,700),this.Bubble(e.Seat,"沒有死亡",Theme.B("#1F7A5A"),800)]));
}
 FxBoard(e,who){
this.Begin("#D0241A0E","#F60A0704");
let rnd=new Random();
let me=this.SeatPos(e.Seat);
let N=13;
let G0=46;
let g=$init(new Canvas(),$o1=>{$o1.Width=644;$o1.Height=644;});
g.Children.Add($init(new Border(),$o1=>{$o1.Width=644;$o1.Height=644;$o1.Background=new LinearGradientBrush(GamePage.Hex("#B98A4E"),GamePage.Hex("#7A5426"),new Point(0,0),new Point(1,1));$o1.BorderBrush=Theme.B("#3A2610");$o1.BorderThickness=new Thickness(7);$o1.CornerRadius=new CornerRadius(6);}));
for(let i=1;i<=13;i++){
g.Children.Add($init(new Line(),$o1=>{$o1.X1=46;$o1.Y1=46*i;$o1.X2=598;$o1.Y2=46*i;$o1.Stroke=Theme.B("#B02A1A08");$o1.StrokeThickness=1.6;}));
g.Children.Add($init(new Line(),$o1=>{$o1.X1=46*i;$o1.Y1=46;$o1.X2=46*i;$o1.Y2=598;$o1.Stroke=Theme.B("#B02A1A08");$o1.StrokeThickness=1.6;}));
}
let c=new Point(GamePage.Mid.X,410);
let board=this.Hid(g,c);
let pos=[[(-4),(-3)],[3,(-4)],[(-3),4],[4,3],[(-5),0],[5,(-1)],[1,5],[(-1),(-5)],[(-4),3],[4,(-2)],[2,4],[(-2),(-4)],[(-2),2],[2,(-2)],[(-1),1],[1,(-1)]];
let stone=((b,d)=>$init(new Grid(),$o1=>{$o1.Width=d;$o1.Height=d;{let $p2=$o1.Children;$p2.Add($init(new Ellipse(),$o3=>{$o3.Width=d;$o3.Height=d;$o3.Fill=new RadialGradientBrush(GamePage.Hex(b?"#5A6068":"#FFFFFF"),GamePage.Hex(b?"#08090B":"#B9B2A2"));}));}}));
let st=$L.ToArray($L.Select($L.Range(0,16),((i)=>this.Hid(stone(i%2===0,41),new Point(c.X+pos[i][0]*46,c.Y+pos[i][1]*46)))));
let last=this.Hid(stone(false,120),c);
let card=this.Hid(CardArt.Back(130),c);
let halo=this.Hid(this.Glow(Theme.B("#FFE2A0"),480),c);
return this.Go(e,who,3200,1400,"300:特效_落子 1500:特效_落子 2150:翻開身份 2450:交牌",((m)=>{
let end=1-GamePage.Part(m,2750,3050);
board.Fade(GamePage.Part(m,80,420)*end);
board.Scale(0.96+0.04*GamePage.Ease(GamePage.Part(m,80,600)));
for(let i=0;i<16;i++){
let a=320+i*102,d=GamePage.Part(m,a,a+110);
st[i].Fade(d*end);
st[i].Scale(1.7-0.7*d*d);
}
let f=GamePage.Part(m,1900,2080),flip=GamePage.Part(m,2120,2360),go=GamePage.Ease(GamePage.Part(m,2430,2850));
last.Fade(f*(flip<0.5?1:0));
last.ScaleX((1.8-0.8*f*f)*Math.cos(Math.min(0.5,flip)*3.1415926535897931),1.8-0.8*f*f);
card.Fade(flip>=0.5?1-GamePage.Part(m,2880,3080):0);
card.At(GamePage.Arc(c,me,go,130));
card.ScaleX(Math.max(0.02,Math.sin((flip-0.5)*3.1415926535897931))*(1.15-0.5*go),1.15-0.5*go);
card.Rot(360*go);
halo.Fade(0.7*GamePage.Hold(m,2100,2260,2430,2650));
}));
}
 FxPress(e,who){
this.Begin("#D0101214","#F8040405");
let rnd=new Random();
let t=this.SeatPos(e.Target);
let cut=[({W:Math.max(1240,GamePage.TW*1.2),X:0.47,Y:0.36,Bar:70,At:1150}),({W:2050,X:0.42,Y:0.285,Bar:170,At:1560}),({W:3500,X:0.405,Y:0.262,Bar:300,At:1930})];
let Shut=2420;
let face=$L.ToArray($L.Select(cut,((q)=>this.Hid((CardArt.Art("角色_戴笠",q.W,q.W*1.5)??new Canvas()),GamePage.Mid))));
let edge=this.Cover($init(new RadialGradientBrush(),$o1=>{{let $p2=$o1.GradientStops;$p2.Add(new GradientStop(Color.FromArgb(40,8,0,0),0));$p2.Add(new GradientStop(Color.FromArgb(70,14,0,0),0.45));$p2.Add(new GradientStop(Color.FromArgb(235,4,0,0),1));}}));
let red=this.Cover(Theme.B("#B01018"));
let top=this.Hid($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW+20;$o1.Height=460;$o1.Fill=Brushes.Black;}),new Point(GamePage.Mid.X,(-230)));
let low=this.Hid($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW+20;$o1.Height=460;$o1.Fill=Brushes.Black;}),new Point(GamePage.Mid.X,1090));
let file=(()=>{
let g=$init(new Canvas(),$o1=>{$o1.Width=190;$o1.Height=236;});
g.Children.Add($init(new Border(),$o1=>{$o1.Width=190;$o1.Height=236;$o1.Background=new LinearGradientBrush(GamePage.Hex("#2A2D33"),GamePage.Hex("#0C0D10"),new Point(0,0),new Point(1,1));$o1.BorderBrush=Theme.B("#5A6068");$o1.BorderThickness=new Thickness(2);$o1.CornerRadius=new CornerRadius(5);}));
Theme.At($init(new Border(),$o1=>{$o1.Width=70;$o1.Height=16;$o1.Background=Theme.B("#3A3E46");$o1.CornerRadius=new CornerRadius(5,5,0,0);}),14,(-14),g);
let s=$init(new Border(),$o1=>{$o1.Child=Theme.Text("極密",38,Theme.B("#D8383F"),true);$o1.BorderBrush=Theme.B("#D8383F");$o1.BorderThickness=new Thickness(4);$o1.Padding=new Thickness(12,0,12,3);$o1.RenderTransformOrigin=new Point(0.5,0.5);$o1.RenderTransform=new RotateTransform((-12));});
Theme.At(s,36,84,g);
return g;
});
let glow=this.Hid(this.Glow(Theme.B("#FF2A2A"),460),t);
let f1=this.Hid(file(),t);
let f2=this.Hid(file(),t);
let dust=this.Bits(12,rnd,((i)=>GamePage.Smoke(150)));
return this.Go(e,who,3650,1100,"1130:特效_心跳 1540:特效_心跳 1910:特效_心跳重 2720:特效_拍桌 2980:特效_拍桌",((m)=>{
let bar=0,pulse=0,on=0;
for(let i=0;i<3;i++){
let q=cut[i];
let end=i<2?cut[i+1].At:2530,x=GamePage.Part(m,q.At,end);
let show=m>=q.At&&m<end;
face[i].Fade(show?1:0);
if(!show){continue;}
let k=0.965+0.05*x+0.05*Math.pow(1-Math.min(1,x*5),3),jolt=Math.sin(x*60)*9*Math.max(0,1-x*5);
on=1;
pulse=Math.pow(1-x,2);
bar=q.Bar*(0.92+0.08*GamePage.Ease(Math.min(1,x*4)));
face[i].Scale(k);
face[i].At(new Point(570+(0.5-q.X)*q.W*k+jolt,430+(0.5-q.Y)*q.W*1.5*k));
}
let shut=GamePage.Part(m,2420,2520),open=GamePage.Part(m,2540,2700);
bar+=(432-bar)*shut*shut;
if(m>=2530){bar=432*(1-GamePage.Ease(open));}
let lid=m>=1150&&open<1?1:0;
edge.Opacity=on*(0.9+0.1*pulse);
red.Opacity=on*(0.03+0.13*pulse);
top.Fade(lid);
low.Fade(lid);
top.At(new Point(GamePage.Mid.X,bar-230));
low.At(new Point(GamePage.Mid.X,1090-bar));
glow.Fade(0.45*GamePage.Hold(m,2560,2740,3150,3500));
let j=0;
for(let q of $it([({S:f1,A:2590,X:(-44),R:(-9)}),({S:f2,A:2850,X:42,R:7})])){
let q1=q;
let x=GamePage.Part(m,q1.A,q1.A+130);
x=x*x;
q1.S.Fade(GamePage.Part(m,q1.A,q1.A+40)*(1-GamePage.Part(m,3250,3550)));
q1.S.Scale(2.4-1.5*x);
this.Quake(((o)=>q1.S.At(new Point(t.X+q1.X,t.Y+8+o))),m,q1.A+130,260,9);
q1.S.Rot(q1.R*(3-2*x));
for(let i=0;i<6;i++){
let b=dust[j*6+i];
let y=GamePage.Part(m,q1.A+130,q1.A+800),z=1-Math.pow(1-y,3),g=i*1.047;
b.S.At(new Point(t.X+q1.X+Math.cos(g)*(90+130*z),t.Y+Math.sin(g)*(70+80*z)));
b.S.Scale(0.5+z);
b.S.Fade(y>0?0.55*(1-y):0);
}
j++;
}
}));
}
 FxClues(e,who){
this.Begin("#F0140E08","#FF080503");
let rnd=new Random();
let me=this.SeatPos(e.Seat);
let cork=this.Full("特效_軟木板");
let fs=$L.ToArray($L.OrderBy([Func.Lock,Func.Decode,Func.Intercept,Func.Probe,Func.Burn,Func.Transfer,Func.Doc],((x)=>rnd.Next())));
let ps=$L.ToArray($L.Select([new Point(150,150),new Point(420,110),new Point(720,130),new Point(1000,170),new Point(190,690),new Point(560,720),new Point(960,680)],((q)=>new Point(q.X*GamePage.TW/1140,q.Y))));
let pin=[];
for(let i=0;i<7;i++){
let g=$init(new Canvas(),$o1=>{$o1.Width=130;$o1.Height=200;});
g.Children.Add($init(new Border(),$o1=>{$o1.Width=130;$o1.Height=200;$o1.Background=Theme.B("#F1E8D4");}));
Theme.At(CardArt.Plain(fs[i],112),9,9,g);
Theme.At(GamePage.Vec(26,["M50,6 a40,40 0 1 1 -0.1,0Z|#C8202C","M38,18 a12,12 0 1 1 -0.1,0Z|#80FFFFFF"]),52,(-8),g);
let s=this.Hid(g,ps[i]);
s.Rot(rnd.Next((-9),10));
pin.push(s);
}
let way=[0,1,5,2,3,6,4,0];
let str=$L.ToArray($L.Select($L.Range(0,7),((i)=>{
let l=$init(new Line(),$o1=>{$o1.X1=ps[way[i]].X;$o1.Y1=ps[way[i]].Y-92;$o1.X2=ps[way[i]].X;$o1.Y2=ps[way[i]].Y-92;$o1.Stroke=Theme.B("#E0303A");$o1.StrokeThickness=3.5;$o1.Opacity=0;});
this.fx.Children.Add(l);
return l;
})));
let key=this.Hid(CardArt.Back(130),GamePage.Mid);
let halo=this.Hid(this.Glow(Theme.B("#FFE2A0"),420),GamePage.Mid);
let mag=this.Hid(GamePage.Vec(330,["M68,68 L95,95|-|#5A3A1C|9","M68,68 L95,95|-|#8A5A2C|4","M42,6 a36,36 0 1 1 -0.1,0Z|#22D8F0FF|#D3A94F|5","M20,30 C24,18 34,12 46,12|-|#B0FFFFFF|3"]),GamePage.Mid);
return this.Go(e,who,3300,1400,"150:檔案滑入 1400:技能_揭露 2350:抽牌",((m)=>{
let end=1-GamePage.Part(m,2950,3260);
cork.Opacity=GamePage.Part(m,0,320)*end;
for(let i=0;i<7;i++){
let x=GamePage.Ease(GamePage.Part(m,120+i*90,330+i*90));
pin[i].Fade(x*end);
pin[i].Scale(1.4-0.4*x);
let y=GamePage.Ease(GamePage.Part(m,1300+i*110,1480+i*110));
let p=ps[way[i]],q=ps[way[i+1]];
str[i].X2=p.X+(q.X-p.X)*y;
str[i].Y2=p.Y-92+(q.Y-p.Y)*y;
str[i].Opacity=(y>0?0.95:0)*end;
}
let w=GamePage.Part(m,1250,2300)*6.999;
let a=Math.trunc(w);
let s=ps[way[a]],t=ps[way[a+1]];
let z=GamePage.Ease(w-a);
let at=new Point(s.X+(t.X-s.X)*z+26,s.Y+(t.Y-s.Y)*z+20);
let to=GamePage.Ease(GamePage.Part(m,2250,2480));
mag.At(GamePage.Lerp(at,new Point(GamePage.Mid.X+28,GamePage.Mid.Y+28),to));
mag.Fade(GamePage.Part(m,1250,1400)*(1-GamePage.Part(m,2750,2950)));
mag.Scale(0.9+0.35*to);
let f=GamePage.Ease(GamePage.Part(m,2650,3050));
key.Fade(GamePage.Part(m,2330,2480)*(1-GamePage.Part(m,3050,3250)));
key.At(GamePage.Arc(GamePage.Mid,me,f,110));
key.Scale(1.25-0.6*f);
halo.Fade(0.7*GamePage.Hold(m,2330,2500,2650,2900));
}));
}
 FxScent(e,who){
this.Begin("#C8301030","#F40B030C");
let rnd=new Random();
let b=new Point(GamePage.Mid.X-330,610),me=this.SeatPos(e.Seat);
let end0=e.Func!==Func.None&&e.Func!==Func.Return?e.Func:Func.Intercept;
let list=$L.ToList($L.Take($L.Where([Func.Burn,Func.Lock,Func.Decode,Func.Lure,Func.Expose,Func.Transfer],((f)=>f!==end0)),5));
list.push(end0);
let cards=$L.ToArray($L.Select(list,((f)=>this.Hid(CardArt.Plain(f,210),GamePage.Mid))));
let halo=this.Hid(this.Glow(Theme.B("#F0A0E0"),700),GamePage.Mid);
let bottle=this.Hid(GamePage.Vec(270,["M24,42 C24,36 30,34 36,34 H64 C70,34 76,36 76,42 L82,88 C82,95 76,97 70,97 H30 C24,97 18,95 18,88Z|#66F6D8F0|#D0FFFFFF|1.6","M21,62 H79 L82,88 C82,94 76,96 70,96 H30 C24,96 18,94 18,88Z|#C8D0489C","M42,22 H58 V34 H42Z|#D3A94F","M38,10 H62 V22 H38Z|#F0DDAE|#8A6A2C|1.5","M62,14 C76,10 90,14 92,24 C90,32 78,30 66,20Z|#B8862E","M28,46 C26,60 26,74 28,86|-|#A0FFFFFF|3"]),b);
let mist=this.Bits(20,rnd,((i)=>{
let g=$init(new Grid(),$o1=>{$o1.Width=260;$o1.Height=260;});
g.Children.Add($init(new Ellipse(),$o1=>{$o1.Width=210;$o1.Height=210;$o1.Fill=new RadialGradientBrush(GamePage.Hex(i%2===0?"#70F08CD0":"#70B07CF0"),GamePage.Hex("#00F08CD0"));$o1.HorizontalAlignment=HorizontalAlignment.Center;$o1.VerticalAlignment=VerticalAlignment.Center;}));
g.Children.Add(GamePage.Smoke(250,0.6));
return g;
}));
let dew=this.Bits(30,rnd,((i)=>$init(new Ellipse(),$o1=>{$o1.Width=3+i%3*2;$o1.Height=3+i%3*2;$o1.Fill=Theme.B("#FFE6FA");})));
return this.Go(e,who,3000,1300,"300:特效_噴霧 1300:特效_噴霧 2150:翻開角色",((m)=>{
let end=1-GamePage.Part(m,2650,2950);
bottle.Fade(GamePage.Part(m,80,320)*(1-GamePage.Part(m,1900,2200)));
bottle.Rot((-6)-5*Math.sin(3.1415926535897931*GamePage.Part(m,300,480))-5*Math.sin(3.1415926535897931*GamePage.Part(m,1300,1480)));
let noz=new Point(b.X+70,b.Y-108);
for(let i=0;i<20;i++){
let q=mist[i];
let a=(i<8?320:1310)+q.P*260,x=GamePage.Part(m,a,a+1500),y=1-Math.pow(1-x,2.4);
q.S.At(new Point(noz.X+(GamePage.Mid.X-noz.X+Math.cos(q.A)*260)*y,noz.Y+(GamePage.Mid.Y-noz.Y+Math.sin(q.A)*170)*y));
q.S.Scale(0.15+1.25*y);
q.S.Rot(q.W*57+x*50);
q.S.Fade(x>0?0.8*Math.sin(3.1415926535897931*Math.min(1,x*1.02))*end:0);
}
for(let q of $it(dew)){
let a=(q.P<0.4?300:1300)+q.P*120,x=GamePage.Part(m,a,a+620);
q.S.At(new Point(noz.X+420*x*q.V,noz.Y+(q.R-0.6)*300*x+110*x*x));
q.S.Fade(x>0?1-x:0);
}
let k=GamePage.Part(m,1350,2150)*5;
let now=Math.min(5,Math.trunc(k));
let fr=k-now;
let show=fr>0.5?Math.min(5,now+1):now;
for(let i=0;i<6;i++){
cards[i].Fade(m>1300&&i===show?GamePage.Part(m,1300,1500)*end:0);
cards[i].ScaleX(now===5?1:Math.max(0.04,Math.abs(Math.cos(fr*3.1415926535897931))),1);
}
halo.Fade(0.6*GamePage.Hold(m,2100,2260,2500,2850));
if(now===5){cards[5].Scale(1+0.1*Math.sin(3.1415926535897931*GamePage.Part(m,2150,2450)));}
}));
}
 FxFist(e,who){
this.Begin("#C0201812","#F4070504");
let rnd=new Random();
let me=this.SeatPos(e.Seat),c=new Point(GamePage.Mid.X,520);
let H1=1660,H2=2240,FW=430,FH=842,Lift=2760;
let desk=this.Hid(this.Glow(Theme.B("#8A5C34"),1600),c);
let crack=this.Hid((CardArt.Art("特效_震裂",1420,1079)??new Canvas()),c);
let heat=this.Hid(this.Glow(Theme.B("#FF7A1E"),620),c);
let card=this.Hid(CardArt.Plain(Func.Expose,190),c);
let shade=this.Hid(this.Glow(Theme.B("#FF000000"),760),c);
let ring=$L.ToArray($L.Select([0,1],((i)=>this.Hid($init(new Ellipse(),$o1=>{$o1.Width=900;$o1.Height=420;$o1.Stroke=Theme.B("#FFE2B8");$o1.StrokeThickness=9;}),c))));
let dust=this.Bits(22,rnd,((i)=>GamePage.Smoke(230)));
let chunk=this.Bits(34,rnd,((i)=>GamePage.Vec(14+rnd.Next(30),["M14,30 L46,6 L88,24 L94,62 L58,94 L18,78Z|"+$s((i%3===0?"#5A3C22":i%3===1?"#3A2614":"#24180D")),"M14,30 L46,6 L88,24 L52,40Z|#7E5A36"])));
let ghost=$L.ToArray($L.Select($L.Range(0,3),((i)=>this.Hid((CardArt.Art("特效_鐵拳",430,842)??new Canvas()),c))));
let fist=this.Hid((CardArt.Art("特效_鐵拳",430,842)??$init(new Canvas(),$o1=>{$o1.Width=430;$o1.Height=842;})),c);
let spark=this.Bits(60,rnd,((i)=>$init(new Ellipse(),$o1=>{$o1.Width=3+i%4;$o1.Height=3+i%4;$o1.Fill=Theme.B(i%3===0?"#FFFFFF":"#FFB84A");})));
let flash=this.Cover(Theme.B("#FFE6C0"));
let shake=new TranslateTransform();
let zoom=new ScaleTransform(1,1,GamePage.Mid.X,430);
this.fx.RenderTransform=$init(new TransformGroup(),$o1=>{{let $p2=$o1.Children;$p2.Add(zoom);$p2.Add(shake);}});
let high=((m)=>m<1550?760-330*GamePage.Ease(GamePage.Part(m,1080,1330))+120*GamePage.Ease(GamePage.Part(m,1330,1550)):m<1660?550*(1-Math.pow(GamePage.Part(m,1550,1660),2.6)):m<1790?0:m<2120?610*GamePage.Ease(GamePage.Part(m,1790,2120)):m<2240?610*(1-Math.pow(GamePage.Part(m,2120,2240),2.8)):980*Math.pow(GamePage.Part(m,2760,3090),1.7));
return this.Go(e,who,3750,1100,"1000:特效_蓄力 1645:特效_鐵拳 2225:特效_鐵拳重 3080:交牌",((m)=>{
let end=1-GamePage.Part(m,3400,3700),a=GamePage.Part(m,1660,2180),b=GamePage.Part(m,2240,2940),up=high(m),go=GamePage.Ease(GamePage.Part(m,3060,3480));
desk.Fade(0.85*GamePage.Ease(GamePage.Part(m,950,1200))*end);
let q1=a>0&&a<1?Math.sin(a*46)*13*Math.pow(1-a,2):0,q2=b>0&&b<1?Math.sin(b*58)*24*Math.pow(1-b,2):0;
shake.Y=q1+q2;
shake.X=(q1+q2)*0.45;
zoom.ScaleX=zoom.ScaleY=1+Math.max(a>0?0.035*Math.pow(1-a,2):0,b>0?0.06*Math.pow(1-b,2):0);
fist.Fade(m>1080&&up<960?1:0);
fist.At(new Point(c.X+6,c.Y-421+142-up));
fist.Rot((-3)+3*Math.min(1,up/400));
let fast=m>1570&&m<1660||m>2140&&m<2240?1:0;
for(let i=0;i<3;i++){
ghost[i].Fade(fast*(0.34-0.09*i));
ghost[i].At(new Point(c.X+6,c.Y-421+142-up-70*(i+1)));
}
shade.Fade(m>1080?0.75*Math.max(0,1-up/620)*end:0);
shade.ScaleX(0.55+up/1100,0.34+up/1900);
crack.Fade(a>0?end:0);
crack.Scale(b>0?0.74+0.3*GamePage.Ease(Math.min(1,b*9)):0.42+0.32*GamePage.Ease(Math.min(1,a*8)));
heat.Fade(b>0?0.75*Math.pow(1-b,1.4)+0.22*end:0.5*(a>0?1-a:0));
let fall=GamePage.Part(m,1120,1300);
card.Fade(GamePage.Part(m,1120,1190)*(1-GamePage.Part(m,3440,3640)));
card.Scale((1.7-0.7*fall*fall)*(1-0.14*GamePage.Ease(Math.min(1,b*9)))*(1-0.4*go));
card.At(GamePage.Arc(c,me,go,120));
card.Rot(7-4*(b>0?1:0)-360*go);
flash.Opacity=Math.max(a>0?0.28*(1-GamePage.Part(m,1660,1770)):0,b>0?0.55*(1-GamePage.Part(m,2240,2410)):0);
for(let i=0;i<2;i++){
let y=i===0?GamePage.Part(m,1660,2020):GamePage.Part(m,2240,2720),z=1-(1-y)*(1-y);
ring[i].Fade(y>0?0.8*(1-y):0);
ring[i].Scale(0.15+(i===0?0.75:1.35)*z);
}
for(let i=0;i<dust.length;i++){
let s=i<8;
let y=s?a:GamePage.Part(m,2240,3240),z=1-Math.pow(1-y,3),g=i*2.4;
let q=dust[i];
q.S.At(new Point(c.X+Math.cos(g)*(110+(s?220:420)*z),c.Y+30+Math.sin(g)*(50+(s?90:170)*z)-60*y));
q.S.Scale(0.4+(s?0.8:1.5)*z);
q.S.Rot(q.W*57+y*40);
q.S.Fade(y>0?(s?0.5:0.7)*Math.pow(1-y,1.3):0);
}
for(let i=0;i<chunk.length;i++){
let s=i<10;
let y=s?GamePage.Part(m,1660,2220):GamePage.Part(m,2240,3190);
let q=chunk[i];
let dx=Math.cos(q.A)*(s?300:560)*q.V,h=(s?260:470)*q.V;
q.S.At(new Point(c.X+Math.sign(dx)*90+dx*y,c.Y+20-h*4*y*(1-y)*0.9+190*y*y*(0.4+q.R)));
q.S.Rot(q.W*57+900*y*(q.V-0.9));
q.S.Scale(1+0.5*Math.sin(y*3.14));
q.S.Fade(y>0&&y<1?Math.min(1,(1-y)*4):0);
}
for(let i=0;i<spark.length;i++){
let s=i<20;
let y=s?GamePage.Part(m,1660,2020):GamePage.Part(m,2240,2800),z=1-(1-y)*(1-y);
let q=spark[i];
q.S.At(new Point(c.X+Math.cos(q.A)*(s?300:520)*z*q.V,c.Y+30-Math.abs(Math.sin(q.A))*(s?200:360)*z*q.V+260*y*y));
q.S.Fade(y>0?1-y:0);
}
}));
}
 static get Ctr(){
return new Point(GamePage.VX,430);
}
 static Pic(name,w,h){
return (CardArt.Art(name,w,h)??$init(new Canvas(),$o1=>{$o1.Width=w;$o1.Height=h;}));
}
 static Bust(r,w){
return r===Role.None?CardArt.RoleBack(w):GamePage.Pic("角色_"+$s(Names.Of$6(r)),w,w*1.5);
}
 static Look(s,w,x,y,p,k){
s.Scale(k);
s.At(new Point(p.X+(0.5-x)*w*k,p.Y+(0.5-y)*w*1.5*k));
}
 static Spot(w,x,y,p,k,tx,ty){
return new Point(p.X+(tx-x)*w*k,p.Y+(ty-y)*w*1.5*k);
}
 Slice(r,w,clip){
let g=$init(new Canvas(),$o1=>{$o1.Width=w;$o1.Height=w*1.5;$o1.Clip=Geometry.Parse(clip);});
g.Children.Add(GamePage.Bust(r,w));
return this.Hid(g,GamePage.Ctr);
}
 static Num0(x){
return $T.Double_ToString(x,"0.0",CultureInfo.InvariantCulture);
}
 static Box(x0,y0,x1,y1){
return "M"+$s(GamePage.Num0(x0))+","+$s(GamePage.Num0(y0))+" L"+$s(GamePage.Num0(x1))+","+$s(GamePage.Num0(y0))+" L"+$s(GamePage.Num0(x1))+","+$s(GamePage.Num0(y1))+" L"+$s(GamePage.Num0(x0))+","+$s(GamePage.Num0(y1))+"Z";
}
 Say(s,size,color,p,kai=false){
let t=Theme.Plain(s,size,Theme.B(color),true);
t.TextWrapping=TextWrapping.NoWrap;
if(kai){t.FontFamily=Theme.Kai;}
return this.Hid(t,p);
}
 Lids(){
let a=this.Hid($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW+20;$o1.Height=460;$o1.Fill=Brushes.Black;}),new Point(GamePage.VX,(-230)));
let b=this.Hid($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW+20;$o1.Height=460;$o1.Fill=Brushes.Black;}),new Point(GamePage.VX,1090));
return ((h)=>{
a.Fade(h>0?1:0);
b.Fade(h>0?1:0);
a.At(new Point(GamePage.VX,h-230));
b.At(new Point(GamePage.VX,1090-h));
});
}
 Dusk(mid=0.5){
return this.Cover($init(new RadialGradientBrush(),$o1=>{{let $p2=$o1.GradientStops;$p2.Add(new GradientStop(Color.FromArgb(0,0,0,0),0));$p2.Add(new GradientStop(Color.FromArgb(40,0,0,0),mid));$p2.Add(new GradientStop(Color.FromArgb(235,0,0,0),1));}}));
}
 static Slam(m,a,b){
let x=GamePage.Part(m,a,b);
return x*x*x;
}
 static Rush(m,a,b){
return 1-Math.pow(1-GamePage.Part(m,a,b),3);
}
 static Jolt(m,at,ms,power){
let x=GamePage.Part(m,at,at+ms);
return x<=0||x>=1?0:Math.sin(x*40)*power*(1-x)*(1-x);
}
 static Send(s,a,b,x,lift,k0,k1,spin){
let y=GamePage.Ease(x);
s.At(GamePage.Arc(a,b,y,lift));
s.Scale(k0+(k1-k0)*y);
s.Rot(spin*y);
}
 static Star(s,c){
return GamePage.Vec(s,["M50,2 L58,42 L98,50 L58,58 L50,98 L42,58 L2,50 L42,42Z|"+$s(c)]);
}
 static Bird(s,c){
return GamePage.Vec(s,["M50,38 C46,30 47,24 53,23 C58,22 61,26 64,28 L58,31 C58,35 56,38 55,41 C66,34 80,22 97,20 C94,26 90,29 86,31 C90,32 92,33 93,34 C88,38 83,39 79,40 C82,42 83,43 84,45 C76,49 66,52 58,54 L57,64 L66,84 L58,80 L53,88 L48,80 L40,84 L47,64 L45,54 C36,52 26,49 17,45 C18,43 20,42 22,40 C18,39 12,37 8,34 C10,33 12,32 15,31 C10,28 6,25 3,20 C20,22 38,32 48,41Z|"+$s(c)]);
}
 static Feather(s,c){
return GamePage.Vec(s,["M14,92 C20,60 40,24 88,8 C90,40 66,72 30,82Z|"+$s(c),"M10,97 C28,70 50,42 84,12|-|#70FFFFFF|1.6"]);
}
 static Thread0(s,a,b,x){
let dx=b.X-a.X,dy=b.Y-a.Y,len=Math.sqrt(dx*dx+dy*dy);
s.ScaleX(Math.max(0.001,len*x/1000),1);
s.At(new Point(a.X+dx*x/2,a.Y+dy*x/2));
s.Rot(Math.atan2(dy,dx)*180/3.1415926535897931);
}
 FxSmoke(e,who){
this.Begin("#FF0A0C0E","#FF020303");
let rnd=new Random();
let p=new Point(GamePage.VX,400);
let w=Math.max(1500,GamePage.TW*1.35);
let art=this.Hid(GamePage.Bust(Role.LaoGui,w),p);
let cold=this.Cover(Theme.B("#FF10161C"));
let dusk=this.Dusk(0.35);
let lids=this.Lids();
let ember=this.Hid(this.Glow(Theme.B("#FF6A1E"),260),p);
let core=this.Hid($init(new Ellipse(),$o1=>{$o1.Width=16;$o1.Height=16;$o1.Fill=Theme.B("#FFE0A0");}),p);
let puff=this.Bits(26,rnd,((i)=>GamePage.Smoke(260)));
return this.Go(e,who,3800,1150,"1180:特效_點燃 1900:特效_心跳 2860:特效_噴霧",((m)=>{
let x=GamePage.Part(m,1120,2900),k=0.94+0.16*GamePage.Ease(x),lx=0.6+0.06*x,ly=0.33+0.07*x;
GamePage.Look(art,w,lx,ly,p,k);
let dead=GamePage.Ease(GamePage.Part(m,2780,3100)),on=GamePage.Part(m,1120,1400);
art.Fade(on*(1-0.88*dead)*(1-GamePage.Part(m,3350,3650)));
cold.Opacity=on*(0.1+0.45*GamePage.Ease(GamePage.Part(m,1900,2800)));
dusk.Opacity=on;
lids(on*92*(1-GamePage.Part(m,3400,3700)));
let tip=GamePage.Spot(w,lx,ly,p,k,0.683,0.432);
let glow=(0.55+0.45*Math.sin(m/190))*(1-dead)*on;
ember.At(tip);
ember.Fade(glow);
ember.Scale(0.6+0.5*glow);
core.At(tip);
core.Fade(glow);
for(let q of $it(puff)){
let life=((m-1150)/1500*q.V+q.P)%1;
if(m<1150){life=0;}
let big=1+1.6*dead;
q.S.At(new Point(tip.X+Math.sin(life*5+q.W)*46*big+60*life,tip.Y-330*life*big));
q.S.Scale((0.25+0.95*life)*big);
q.S.Rot(q.W*57+60*life);
q.S.Fade(on*Math.sin(life*3.1415926535897931)*(0.35+0.4*dead)*(1-GamePage.Part(m,3200,3700)));
}
}));
}
 FxMantis(e,who){
this.Begin("#E81A1608","#FC060502");
let rnd=new Random();
let t=this.SeatPos(e.Target),c=new Point(GamePage.VX,430);
let halo=this.Hid(this.Glow(Theme.B("#E8C060"),980),c);
let shade=this.Hid(GamePage.Bird(1500,"#D0000000"),c);
let S=620;
let rim="M14,84 C14,78 86,78 86,84 C86,92 14,92 14,84Z";
let back=this.Hid(GamePage.Vec(620,["M50,10 C22,14 14,36 14,84 M50,10 C38,16 34,40 34,80 M50,10 C62,16 66,40 66,80 M50,10 C78,14 86,36 86,84|-|#8A6420|1.1"]),c);
let prey=this.Hid(this.Prey(e.Target,210),t);
let front=this.Hid(GamePage.Vec(620,["M50,10 C24,16 20,40 22,88 M50,10 C42,18 42,44 42,90 M50,10 C58,18 58,44 58,90 M50,10 C76,16 80,40 78,88|-|#F2CF7A|1.6","M15,56 C30,63 70,63 85,56|-|#F2CF7A|1.6",$s("M14,84 C14,78 86,78 86,84 C86,92 14,92 14,84Z")+"|#C8963A|#FFE9A8|1","M50,10 a5,5 0 1 1 0.1,0Z|-|#FFE9A8|1.6"]),c);
let plume=this.Bits(18,rnd,((i)=>GamePage.Feather(54+rnd.Next(40),i%3===0?"#F6DE8C":i%3===1?"#E8B93C":"#C98F1E")));
let dust=this.Bits(12,rnd,((i)=>GamePage.Smoke(220)));
let Hit=2420;
return this.Go(e,who,3950,1150,"1180:特效_披風 1720:特效_披風 2420:特效_鳥籠",((m)=>{
let f=GamePage.Part(m,1100,1980),end=1-GamePage.Part(m,3650,3900),go=GamePage.Ease(GamePage.Part(m,3100,3600)),come=GamePage.Ease(GamePage.Part(m,1500,1950));
shade.Fade(Math.sin(f*3.1415926535897931)*0.95);
shade.At(new Point((-700)+(GamePage.TW+1400)*f,760-620*f));
shade.ScaleX(0.9+0.5*f,(0.9+0.5*f)*(0.75+0.3*Math.abs(Math.sin(m/110))));
shade.Rot(18);
halo.Fade(0.5*GamePage.Part(m,1500,2100)*end*(1-go));
let at=GamePage.Arc(c,t,go,60);
let k=1-0.66*go;
prey.Fade(come*end);
prey.At(go>0?new Point(at.X,at.Y+20*k):new Point(GamePage.Arc(t,c,come,60).X+GamePage.Jolt(m,2420,420,12),GamePage.Arc(t,c,come,60).Y+20));
prey.Scale((0.4+0.6*come)*k);
let d=GamePage.Part(m,1980,2420);
d=d*d;
let bounce=m>2420?Math.abs(Math.sin(GamePage.Part(m,2420,2840)*3.1415926535897931*2))*34*(1-GamePage.Part(m,2420,2840)):0;
for(let q of $it([back,front])){
q.Fade(m>1960?end:0);
q.Scale(k);
q.At(new Point(at.X,at.Y-900*(1-d)-bounce));
q.Rot(m>2420?0:6*Math.sin(m/90)*(1-d));
}
for(let q of $it(plume)){
let z=GamePage.Part(m,1500+q.P*700,3300+q.P*600);
q.S.At(new Point(GamePage.TW*q.R+Math.sin(z*9+q.W)*90,(-60)+980*z));
q.S.Rot(q.W*57+Math.sin(z*9)*60);
q.S.Fade(Math.sin(z*3.1415926535897931)*end);
}
for(let q of $it(dust)){
let z=GamePage.Rush(m,2420,3220);
q.S.At(new Point(c.X+Math.cos(q.A)*(160+260*z),c.Y+230+Math.sin(q.A)*40));
q.S.Scale(0.4+z);
q.S.Fade(m>2420?0.55*(1-GamePage.Part(m,2420,3220)):0);
}
}));
}
 FxSell(e,who){
this.Begin("#FF141416","#FF030304");
let me=this.SeatPos(e.Seat),t=this.SeatPos(e.Target);
let w1=Math.max(2500,GamePage.TW*2.2),w2=Math.max(2300,GamePage.TW*2),w3=Math.max(1290,GamePage.TW*1.14);
let s1=this.Hid(GamePage.Bust(Role.XiaoBai,w1),GamePage.Ctr);
let s2=this.Hid(GamePage.Bust(Role.XiaoBai,w2),GamePage.Ctr);
let s3=this.Hid(GamePage.Bust(Role.XiaoBai,w3),GamePage.Ctr);
let p3=new Point(GamePage.VX,400);
let split=w3*0.535,h3=w3*1.5;
let dark=$init(new Canvas(),$o1=>{$o1.Width=w3;$o1.Height=h3;$o1.Clip=Geometry.Parse("M"+$s(GamePage.Num0(split))+",0 L"+$s(GamePage.Num0(w3))+",0 L"+$s(GamePage.Num0(w3))+","+$s(GamePage.Num0(h3))+" L"+$s(GamePage.Num0(split-30))+","+$s(GamePage.Num0(h3))+"Z");});
dark.Children.Add($init(new Rectangle(),$o1=>{$o1.Width=w3;$o1.Height=h3;$o1.Fill=new LinearGradientBrush($init(new GradientStopCollection(),$o2=>{$o2.Add(new GradientStop(Color.FromArgb(235,18,2,6),0));$o2.Add(new GradientStop(Color.FromArgb(250,6,0,2),1));}),new Point(0.5,0),new Point(1,0));}));
let half=this.Hid(dark,GamePage.Ctr);
let glint=this.Hid(this.Glow(Theme.B("#FF2A3A"),130),GamePage.Ctr);
let dusk=this.Dusk(0.5);
let lids=this.Lids();
let w=$L.ToArray($L.Select(["抱歉——","他出的價，比較高。"],((s,i)=>this.Say(s,44,"#F4F0EA",new Point(GamePage.VX,758),true))));
let own=$L.ToArray($L.Select([CardColor.Red,CardColor.Blue],((c,i)=>this.Hid(CardArt.Back(130),me))));
let got=this.Hid(CardArt.Back(150),t);
return this.Go(e,who,4600,1150,"1150:特效_心跳 1750:特效_心跳 2400:特效_拍桌 3050:特效_散牌 3600:交牌",((m)=>{
let end=1-GamePage.Ease(GamePage.Part(m,4150,4500));
s1.Fade(m>=1150&&m<1750?1:0);
GamePage.Look(s1,w1,0.5+0.1*GamePage.Part(m,1150,1750),0.245,new Point(GamePage.VX,430),1);
s2.Fade(m>=1750&&m<2400?1:0);
GamePage.Look(s2,w2,0.6,0.375,new Point(GamePage.VX,430),0.94+0.1*GamePage.Part(m,1750,2400));
let k=1+0.05*GamePage.Part(m,2400,4500);
s3.Fade(m>=2400?end:0);
GamePage.Look(s3,w3,0.53,0.27,new Point(p3.X+GamePage.Jolt(m,2400,350,10),p3.Y),k);
let sh=GamePage.Ease(GamePage.Part(m,2480,2850));
half.Fade(m>=2400?0.93*sh*end:0);
GamePage.Look(half,w3,0.53,0.27,p3,k);
let ey=GamePage.Spot(w3,0.53,0.27,p3,k,0.668,0.232);
glint.At(ey);
glint.Fade(0.75*sh*end*(0.7+0.3*Math.sin(m/130)));
dusk.Opacity=(m>=1150?1:0)*end;
lids(m<1150?0:m<1750?250:m<2400?190:(80*end));
w[0].Fade(GamePage.Hold(m,1850,2000,2300,2400));
w[1].Fade(GamePage.Hold(m,2600,2800,3500,3700));
for(let i=0;i<2;i++){
let x=GamePage.Part(m,2950+i*110,3550+i*110),dir=i===0?(-1):1;
own[i].Fade(GamePage.Part(x,0,0.1)*(1-GamePage.Part(x,0.75,1)));
own[i].At(new Point(GamePage.VX+dir*(90+330*x),560-210*Math.sin(x*2.2)+330*x*x));
own[i].Rot(dir*620*x);
own[i].ScaleX(Math.cos(x*9),1);
}
let g=GamePage.Part(m,3480,4250);
got.Fade(GamePage.Part(g,0,0.1)*(1-GamePage.Part(g,0.9,1)));
GamePage.Send(got,t,me,g,190,0.7,0.75,720);
let big=Math.sin(g*3.1415926535897931);
got.Scale(0.7+0.75*big);
}));
}
 FxWaltz(e,who){
this.Begin("#FF2A1608","#FF0A0402");
let rnd=new Random();
let me=this.SeatPos(e.Seat),t=this.SeatPos(e.Target),c=new Point(GamePage.VX,440);
let floor=this.Hid($init(new Ellipse(),$o1=>{$o1.Width=1060;$o1.Height=380;$o1.Fill=new RadialGradientBrush(GamePage.Hex("#70FFD88A"),GamePage.Hex("#00FFC86A"));}),new Point(GamePage.VX,560));
let cone=this.Hid(GamePage.Sized(900,700,$init(new Path(),$o1=>{$o1.Data=Geometry.Parse("M400,0 L500,0 L900,700 L0,700Z");$o1.Fill=new LinearGradientBrush(Color.FromArgb(120,255,236,190),Color.FromArgb(0,255,226,160),new Point(0,0),new Point(0,1));})),new Point(GamePage.VX,330));
let bokeh=this.Bits(40,rnd,((i)=>this.Glow(Theme.B(i%3===0?"#FFE9B8":i%3===1?"#FFC86A":"#FFF6E0"),34+rnd.Next(80))));
let back=$L.ToArray($L.Select($L.Range(0,10),((i)=>this.Hid(CardArt.Back(112),c))));
let P=16;
let petal=$L.ToArray($L.Select($L.Range(0,16),((i)=>this.Hid(GamePage.Petal(Theme.B(i%3===0?"#E02848":i%3===1?"#A81430":"#C81E3C"),150-i*5),c))));
let heart=this.Hid(this.Glow(Theme.B("#FF5A70"),420),c);
let front=$L.ToArray($L.Select($L.Range(0,10),((i)=>this.Hid(CardArt.Back(112),c))));
let mask=this.Hid(CardArt.RoleCard(Role.Tuxedo,170),c);
let burst=this.Hid($init(new Ellipse(),$o1=>{$o1.Width=520;$o1.Height=520;$o1.Stroke=Theme.B("#FFC0C8");$o1.StrokeThickness=9;}),c);
return this.Go(e,who,4700,1150,"1150:特效_牌旋 3480:特效_銀鈴 3900:交牌",((m)=>{
let on=GamePage.Ease(GamePage.Part(m,1100,1450)),end=1-GamePage.Part(m,4350,4650),spin=2.2*GamePage.Part(m,1150,3450)+11*Math.pow(GamePage.Part(m,1350,3450),2.4),shrink=GamePage.Ease(GamePage.Part(m,2650,3450)),go=GamePage.Part(m,3800,4450);
floor.Fade(on*end);
cone.Fade(0.9*on*end);
for(let q of $it(bokeh)){
q.S.At(new Point(GamePage.TW*q.R+20*Math.sin(m/700+q.W),30+300*q.P*q.V));
q.S.Fade(on*end*(0.25+0.3*Math.sin(m/240+q.W)));
}
mask.Fade(on*(1-GamePage.Ease(GamePage.Part(m,2700,3050))));
mask.ScaleX(Math.max(0.04,Math.abs(Math.cos(spin*1.2))),1);
mask.At(new Point(c.X,c.Y-30));
for(let i=0;i<10;i++){
let come=GamePage.Ease(GamePage.Part(m,1250+i*60,1800+i*60)),a=spin+i*3.1415926535897931*2/10,rx=430*(1-shrink),ry=150*(1-shrink);
let q=GamePage.Lerp(t,new Point(c.X+Math.cos(a)*rx,c.Y+60-60*shrink+Math.sin(a)*ry),come);
let near=Math.sin(a)>0;
let k=(0.78+0.28*Math.sin(a))*(1-0.72*shrink);
for(let z of $it([back[i],front[i]])){
z.At(q);
z.ScaleX(k*Math.max(0.12,Math.abs(Math.sin(a+0.6))),k);
z.Rot(14*Math.cos(a));
}
let f=GamePage.Part(m,1250+i*60,1350+i*60)*(1-GamePage.Part(m,3350,3460));
back[i].Fade(near?0:f*0.75);
front[i].Fade(near?f:0);
}
let open=GamePage.Rush(m,2850,3560);
let at=GamePage.Arc(c,me,GamePage.Ease(go),120);
let rk=(0.25+0.95*open)*(1-0.62*GamePage.Ease(go));
for(let i=0;i<16;i++){
let a=i*2.4+0.4*open+3*go,rr=(78-i*4.4)*rk;
petal[i].At(new Point(at.X+Math.cos(a)*rr,at.Y+Math.sin(a)*rr));
petal[i].Rot(a*57.3+90);
petal[i].Scale(rk*0.9);
petal[i].Fade(GamePage.Part(m,2850,3050)*end);
}
heart.At(at);
heart.Scale(rk);
heart.Fade(0.8*GamePage.Part(m,2900,3400)*end);
let z2=GamePage.Part(m,3450,3900);
burst.Fade(z2>0?1-z2:0);
burst.Scale(0.3+1.1*GamePage.Ease(z2));
}));
}
 FxHat(e,who){
this.Begin("#F8280E38","#FF08030E");
let rnd=new Random();
let me=this.SeatPos(e.Seat),hat=new Point(GamePage.VX,600);
let S=430;
let ray=$L.ToArray($L.Select($L.Range(0,12),((i)=>this.Hid(GamePage.Sized(150,1000,$init(new Path(),$o1=>{$o1.Data=Geometry.Parse("M70,1000 L80,1000 L150,0 L0,0Z");$o1.Fill=new LinearGradientBrush(Color.FromArgb(0,224,150,255),Color.FromArgb(90,240,200,255),new Point(0,0),new Point(0,1));})),hat))));
let inside=this.Hid(GamePage.Vec(430,["M0,20 C0,6 100,6 100,20 C100,34 0,34 0,20Z|#46305A|#C09ADC|0.8","M20,20 C20,11 80,11 80,20 C80,29 20,29 20,20Z|#040106|#5A2A78|0.8"]),hat);
let card=this.Hid(CardArt.Back(130),me);
let outs=this.Bits(7,rnd,((i)=>CardArt.Back(104)));
let keep1=this.Hid(CardArt.Back(140),hat);
let puff=this.Bits(18,rnd,((i)=>GamePage.Smoke(280)));
let strip=this.Bits(70,rnd,((i)=>$init(new Rectangle(),$o1=>{$o1.Width=9+i%4*3;$o1.Height=24+i%3*14;$o1.Fill=Theme.B(["#F2C14E","#E0487A","#7AC8F0","#B06AE8","#F4F0FF"][i%5]);})));
let front=this.Hid(GamePage.Vec(430,["M20,25 C34,31 66,31 80,25 L84,90 C84,99 16,99 16,90Z|#2C1A3A|#9A6AB8|0.7","M19.6,31 C34,38 66,38 80.4,31 L81.4,47 C66,54 34,54 18.6,47Z|#B8203E|#F0607A|0.5","M26,54 C25,68 24,80 24,92|-|#30FFFFFF|3","M0,20 C0,34 100,34 100,20 C98,27 84,30.5 50,30.5 C16,30.5 2,27 0,20Z|#54366C|#D0A8EC|0.7"]),hat);
let wand=this.Hid(GamePage.Vec(420,["M4,52 L82,46 L82,54 L4,56Z|#141018|#6A6070|0.5","M82,44 H98 V56 H82Z|#F6F0E0"]),hat);
let tap=this.Hid(GamePage.Star(150,"#FFF3C4"),hat);
let face=this.Hid(CardArt.RoleCard(Role.JiuJiu,150),new Point(GamePage.VX-400,470));
return this.Go(e,who,4500,1150,"1180:特效_披風 1950:特效_敲帽 2250:特效_敲帽 2560:特效_變出 3600:交牌",((m)=>{
let on=GamePage.Rush(m,1120,1400),end=1-GamePage.Part(m,4100,4450),boom=GamePage.Part(m,2560,3700),j=GamePage.Jolt(m,2560,300,12);
let y=600+360*(1-on);
for(let q of $it([inside,front])){
q.At(new Point(GamePage.VX+j,y));
q.Fade(on*end);
let sq=m>2480&&m<2640?Math.sin((m-2480)/160*3.1415926535897931)*0.12:0;
q.ScaleX(1+sq,1-sq);
}
face.Fade(on*end);
face.Rot((-6));
for(let i=0;i<12;i++){
let a=(i-5.5)*15+6*Math.sin(m/500+i),r=a*3.1415926535897931/180;
ray[i].At(new Point(GamePage.VX+Math.sin(r)*560,520-Math.cos(r)*560));
ray[i].Rot(a);
ray[i].Fade(0.75*GamePage.Rush(m,2560,2800)*(1-GamePage.Part(m,3500,4000)));
}
let a1=GamePage.Part(m,1300,1820);
let mouth=new Point(GamePage.VX,505);
card.Fade(GamePage.Part(a1,0,0.1)*(1-GamePage.Part(m,1900,1960)));
GamePage.Send(card,me,new Point(mouth.X,mouth.Y-90+210*GamePage.Ease(GamePage.Part(m,1700,1900))),GamePage.Part(m,1300,1700),260,0.6,0.95,360);
let t1=GamePage.Part(m,1750,1950),up=Math.abs(Math.sin(Math.max(0,Math.min(2,(m-1950)/300))*3.1415926535897931));
wand.Fade(GamePage.Part(t1,0,0.3)*(1-GamePage.Part(m,2700,2900)));
wand.At(new Point(GamePage.VX+330,400-60*up));
wand.ScaleX((-1),1);
wand.Rot((-26)+20*up);
let tp=Math.max(m>=1950?1-GamePage.Part(m,1950,2150):0,m>=2250?1-GamePage.Part(m,2250,2450):0);
tap.At(new Point(GamePage.VX+148,462));
tap.Fade(tp);
tap.Scale(0.4+0.8*tp);
tap.Rot(60*tp);
for(let q of $it(puff)){
let z=GamePage.Rush(m,2560,3500);
q.S.At(new Point(GamePage.VX+Math.cos(q.A)*300*z*q.V,480-200*z*q.V+Math.sin(q.A)*110*z));
q.S.Scale(0.3+1.3*z);
q.S.Fade(boom>0?0.7*(1-GamePage.Part(m,2560,3500)):0);
}
for(let q of $it(strip)){
let z=GamePage.Part(m,2560,3900+300*q.P),a=(-1.5707963267948966)+(q.R-0.5)*2.1,v0=760*q.V;
q.S.At(new Point(GamePage.VX+Math.cos(a)*v0*GamePage.Rush(m,2560,3700),500+Math.sin(a)*v0*Math.sin(Math.min(1,z*1.25)*3.1415926535897931*0.5)+760*z*z));
q.S.Rot(q.W*57+900*z);
q.S.ScaleX(Math.cos(z*16+q.W),1);
q.S.Fade(z>0?1-GamePage.Part(z,0.8,1):0);
}
for(let i=0;i<outs.length;i++){
let q=outs[i];
let z=GamePage.Part(m,2580+i*30,3500),a=(-1.5707963267948966)+(i-3)*0.34;
q.S.At(new Point(GamePage.VX+Math.cos(a)*520*GamePage.Ease(z),500+Math.sin(a)*420*Math.sin(z*2.2)+360*z*z));
q.S.Rot((i-3)*150*z);
q.S.Fade(z>0?1-GamePage.Part(z,0.65,1):0);
}
let s=GamePage.Rush(m,2620,3150),g=GamePage.Part(m,3500,4150);
keep1.Fade(GamePage.Part(m,2600,2680)*(1-GamePage.Part(g,0.88,1)));
if(g<=0){
keep1.At(new Point(GamePage.VX,500-250*s));
keep1.Scale(0.5+0.9*s);
keep1.Rot(0);
keep1.ScaleX((0.5+0.9*s)*Math.cos((1-s)*3.1415926535897931*3),0.5+0.9*s);
}
else {GamePage.Send(keep1,new Point(GamePage.VX,250),me,g,90,1.4,0.55,360);}
}));
}
 FxDeploy(e,who){
this.Begin("#FA06243C","#FF020C16");
let me=this.SeatPos(e.Seat),t=this.SeatPos(e.Target);
let grid=$init(new Canvas(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;});
for(let i=0;i<=Math.trunc((GamePage.TW/43));i++){grid.Children.Add($init(new Line(),$o1=>{$o1.X1=i*43;$o1.X2=i*43;$o1.Y1=0;$o1.Y2=860;$o1.Stroke=Theme.B(i%4===0?"#604FA8D8":"#283F90C0");$o1.StrokeThickness=1;}));}
for(let i=0;i<=20;i++){grid.Children.Add($init(new Line(),$o1=>{$o1.X1=0;$o1.X2=GamePage.TW;$o1.Y1=i*43;$o1.Y2=i*43;$o1.Stroke=Theme.B(i%4===0?"#604FA8D8":"#283F90C0");$o1.StrokeThickness=1;}));}
let net=this.Hid(grid,GamePage.Ctr);
let n=this.v.Seats.length;
let dots=$L.ToArray($L.Select($L.Range(0,n),((i)=>this.Hid($init(new Ellipse(),$o1=>{$o1.Width=i===e.Target?40:26;$o1.Height=i===e.Target?40:26;$o1.Fill=Theme.B(i===e.Target?"#FF5A50":i===e.Seat?"#FFE2A0":"#8AD0F4");$o1.Stroke=Theme.B("#FFFFFF");$o1.StrokeThickness=2;}),this.SeatPos(i)))));
let name=$L.ToArray($L.Select($L.Range(0,n),((i)=>this.Say(this.NameOf(i),19,i===e.Target?"#FF9A90":"#BFE6FA",new Point(this.SeatPos(i).X,this.SeatPos(i).Y+34)))));
let K=5;
let way=$L.ToArray($L.Select($L.Range(0,5),((i)=>{
let a=0.37699111843077515+i*3.1415926535897931*0.76/(4);
let q=new Point(t.X+Math.cos(a)*250,t.Y+Math.sin(a)*190);
let mid=new Point(GamePage.TW*(0.88-0.76*i/(4)),470+90*Math.sin(i*2.1));
return [new Point(me.X+60,me.Y-40),mid,q];
})));
let seg=$L.ToArray($L.Select($L.Range(0,10),((i)=>this.Hid($init(new Rectangle(),$o1=>{$o1.Width=1000;$o1.Height=9;$o1.Fill=Theme.B("#FFE2A0");}),GamePage.Ctr))));
let head=$L.ToArray($L.Select($L.Range(0,5),((i)=>this.Hid(GamePage.Vec(58,["M4,10 L96,50 L4,90 L26,50Z|#FFE2A0"]),GamePage.Ctr))));
let tagm=$L.ToArray($L.Select($L.Range(0,5),((i)=>this.Say("部下"+$s($T.String_Substring(("甲乙丙丁戊"),i,1)),20,"#FFF0C8",GamePage.Ctr))));
let ring=$L.ToArray($L.Select($L.Range(0,2),((i)=>this.Hid($init(new Ellipse(),$o1=>{$o1.Width=330;$o1.Height=330;$o1.Stroke=Theme.B("#FF5A50");$o1.StrokeThickness=6;$o1.StrokeDashArray=$init(new DoubleCollection(),$o2=>{$o2.Add(5);$o2.Add(3);});}),t))));
let title=this.Say("部署圖　第一號",30,"#BFE6FA",new Point(190,46));
let stamp=this.Hid(GamePage.Stamp("包圍完成"),new Point(GamePage.VX,470));
let scan=this.Hid(GamePage.Sized(360,360,$init(new Path(),$o1=>{$o1.Data=Geometry.Parse("M180,180 L180,0 A180,180 0 0 1 336,90Z");$o1.Fill=Theme.B("#60FF8A80");})),t);
let face=$L.ToArray($L.Select($L.Range(0,5),((i)=>this.Hid(CardArt.Back(124),t))));
let link=((s,a,b,x)=>{
let dx=b.X-a.X,dy=b.Y-a.Y,len=Math.sqrt(dx*dx+dy*dy);
s.ScaleX(Math.max(0.001,len*x/1000),1);
s.At(new Point(a.X+dx*x/2,a.Y+dy*x/2));
s.Rot(Math.atan2(dy,dx)*180/3.1415926535897931);
});
return this.Go(e,who,4700,1150,"1150:檔案滑入 1500:特效_對焦 1950:特效_腳步 2150:特效_腳步 2350:特效_腳步 2550:特效_腳步 2980:特效_鎖鏡 3250:檔案蓋章 3650:特效_散牌",((m)=>{
let on=GamePage.Ease(GamePage.Part(m,1100,1350)),end=1-GamePage.Part(m,4350,4650);
net.Fade(on*end);
title.Fade(on*end);
for(let i=0;i<n;i++){
let x=GamePage.Part(m,1250+i*50,1400+i*50),beat=i===e.Target?1+0.16*Math.sin(m/110):1;
dots[i].Fade(x*end);
dots[i].Scale((2-x)*beat);
name[i].Fade(x*end);
}
for(let i=0;i<5;i++){
let a=GamePage.Ease(GamePage.Part(m,1600+i*110,2150+i*110)),b=GamePage.Ease(GamePage.Part(m,2150+i*110,2750+i*60));
let q=way[i];
link(seg[i*2],q[0],q[1],a);
link(seg[i*2+1],q[1],q[2],b);
seg[i*2].Fade(a>0?0.9*end:0);
seg[i*2+1].Fade(b>0?0.9*end:0);
let h=b>0?GamePage.Lerp(q[1],q[2],b):GamePage.Lerp(q[0],q[1],a);
let f=b>0?q[1]:q[0];
let g=b>0?q[2]:q[1];
head[i].At(h);
head[i].Rot(Math.atan2(g.Y-f.Y,g.X-f.X)*180/3.1415926535897931);
head[i].Fade(a>0?end:0);
tagm[i].At(new Point(h.X+8,h.Y+40));
tagm[i].Fade(a>0?end:0);
}
let c2=GamePage.Rush(m,2800,3000);
for(let i=0;i<2;i++){
ring[i].Fade(m>2780?end:0);
ring[i].Scale((2.2-1.2*c2)*(i===0?1:0.72));
ring[i].Rot((i===0?1:(-1))*m/14);
}
scan.Fade(0.9*GamePage.Part(m,2980,3100)*end);
scan.Rot(m/3.2);
let s=GamePage.Slam(m,3100,3250);
stamp.Fade(GamePage.Part(m,3100,3160)*(1-GamePage.Part(m,3550,3750)));
stamp.Scale(4.6-2.5*s);
stamp.Rot((-10));
for(let i=0;i<5;i++){
let x=GamePage.Rush(m,3600+i*60,3950+i*60);
let z=new Point(GamePage.VX+(i-2)*146,470);
face[i].At(GamePage.Lerp(t,z,x));
face[i].Scale(0.35+0.75*x);
face[i].Rot((i-2)*5*x);
face[i].Fade(GamePage.Part(m,3600+i*60,3680+i*60)*end);
}
}));
}
 FxNeedle(e,who){
this.Begin("#EE15110C","#FC050302");
let c=new Point(GamePage.VX,440);
let n=this.v.Seats.length;
let foe=$L.ToArray($L.OrderBy($L.Where($L.Range(0,n),((i)=>i!==e.Seat)),((i)=>this.SeatPos(i).X)));
let K=foe.length;
let at=$L.ToArray($L.Select(foe,((i)=>new Point(this.SeatPos(i).X,Math.max(150,this.SeatPos(i).Y+20)))));
let halo=this.Hid(this.Glow(Theme.B("#E8B860"),620),c);
let hand=$L.ToArray($L.Select($L.Range(0,K*3),((i)=>this.Hid(CardArt.Back(92),at[Math.trunc(i/3)]))));
let say=$L.ToArray($L.Select($L.Range(0,K),((i)=>this.Hid(CardArt.Plain(Func.Expose,98),at[i]))));
let gold=new LinearGradientBrush($init(new GradientStopCollection(),$o1=>{$o1.Add(new GradientStop(GamePage.Hex("#FFFFF0C0"),0));$o1.Add(new GradientStop(GamePage.Hex("#FFD89A30"),1));}),new Point(0,0),new Point(0,1));
let line=$L.ToArray($L.Select($L.Range(0,K+1),((i)=>this.Hid($init(new Rectangle(),$o1=>{$o1.Width=1000;$o1.Height=5;$o1.Fill=gold;}),c))));
let sew=$L.ToArray($L.Select($L.Range(0,K*3),((i)=>this.Hid(GamePage.Vec(50,["M14,14 L86,86 M86,14 L14,86|-|#40201004|16","M14,14 L86,86 M86,14 L14,86|-|#FFD870|10"]),c))));
let spark=$L.ToArray($L.Select($L.Range(0,K),((i)=>this.Hid(this.Glow(Theme.B("#FFF0B8"),260),at[i]))));
let jin=this.Hid(CardArt.RoleCard(Role.LaoJin,190),c);
let pin=this.Hid(GamePage.Vec(210,["M2,50 L70,46.6 C84,45 97,46 98,50 C97,54 84,55 70,53.4Z|#E8EEF2|#8A949C|0.5","M82,48.6 H93 C95,49 95,51 93,51.4 H82Z|#1A1408","M6,49.6 L72,48|-|#FFFFFF|0.9"]),c);
let mine=this.Hid(CardArt.Back(170),c);
let shock=this.Hid($init(new Ellipse(),$o1=>{$o1.Width=620;$o1.Height=620;$o1.Stroke=Theme.B("#FFE9A8");$o1.StrokeThickness=8;}),c);
let word=this.Say("這一手，沒有人能回應",50,"#FFE9B0",new Point(GamePage.VX,760),true);
let hop=Math.min(330,1500/K);
let hit=$L.ToArray($L.Select($L.Range(0,K),((i)=>1700+i*hop)));
let last=hit[K-1]+260;
let cue="1180:特效_披風 "+$s($T.String_Join(" ",$L.Select(hit,((h)=>Math.trunc(h)+":特效_縫線"))))+" "+Math.trunc((last+60))+":特效_拍桌 "+Math.trunc((last+80))+":特效_癒合";
return this.Go(e,who,last+1300,1150,cue,((m)=>{
let on=GamePage.Ease(GamePage.Part(m,1100,1350)),end=1-GamePage.Part(m,last+950,last+1250),tug=GamePage.Jolt(m,last,420,10),win=GamePage.Rush(m,last+40,last+360);
halo.Fade((0.45+0.4*win)*on*end);
jin.Fade(on*end*(1-GamePage.Ease(GamePage.Part(m,last-120,last+60))));
jin.Scale(0.9+0.1*on);
for(let i=0;i<K;i++){
let up=GamePage.Ease(GamePage.Part(m,1250+i*40,1550+i*40)),shut=GamePage.Rush(m,hit[i],hit[i]+190);
for(let j=0;j<3;j++){
let h=hand[i*3+j];
h.Fade(up*end);
h.At(new Point(at[i].X+(j-1)*46*(1-0.86*shut)+tug*0.5,at[i].Y+40*(1-up)+Math.abs(j-1)*5));
h.Rot((j-1)*13*(1-shut));
}
let peek=GamePage.Ease(GamePage.Part(m,hit[i]-420,hit[i]-60));
say[i].Fade(peek*end);
say[i].At(new Point(at[i].X,at[i].Y+10-74*peek*(1-shut)));
say[i].Rot(Math.sin(m/50)*2*(1-shut));
if(shut>0){say[i].Fade((1-shut)*end);}
spark[i].Fade(m>hit[i]?1-GamePage.Part(m,hit[i],hit[i]+380):0);
spark[i].Scale(0.4+0.9*shut);
for(let j=0;j<3;j++){
let z=GamePage.Rush(m,hit[i]+30+j*55,hit[i]+190+j*55);
let s=sew[i*3+j];
s.Fade(z>0?end:0);
s.Scale(2.1-1.1*z);
s.At(new Point(at[i].X+tug*0.5,at[i].Y+(j-1)*42));
}
}
let go=m<hit[0]?GamePage.Slam(m,1400,hit[0]):0;
let leg=0;
while(leg<K&&m>=hit[leg]){leg++;}
let stop=((i)=>i<0?c:i<K?at[i]:new Point(GamePage.TW+320,c.Y-260));
let x=leg===0?go:leg<K?GamePage.Ease(GamePage.Part(m,hit[leg-1],hit[leg])):GamePage.Ease(GamePage.Part(m,hit[K-1]+40,last));
let a=stop(leg-1),b=stop(leg),tip=new Point(a.X+(b.X-a.X)*x,a.Y+(b.Y-a.Y)*x);
for(let i=0;i<=K;i++){
GamePage.Thread0(line[i],stop(i-1),stop(i),i<leg?1:i===leg?x:0);
line[i].Fade(i<=leg&&(i<leg||x>0)&&i<K?end*(i===0?1-win:1):0);
if(i===K){line[i].Fade(leg===K?end*(1-win):0);}
}
let dir=Math.atan2(b.Y-a.Y,b.X-a.X);
pin.At(new Point(tip.X+Math.cos(dir)*60,tip.Y+Math.sin(dir)*60));
pin.ScaleX((-1),1);
pin.Rot(dir*180/3.1415926535897931);
pin.Fade(m>1380&&m<last?1:0);
mine.Fade(win*end);
mine.Scale(1.7-0.7*win);
mine.At(new Point(c.X,c.Y+4*Math.sin(m/200)));
shock.Fade(win>0?1-GamePage.Part(m,last+40,last+640):0);
shock.Scale(0.3+1.2*GamePage.Rush(m,last+40,last+640));
word.Fade(GamePage.Ease(GamePage.Part(m,last+120,last+380))*end);
}));
}
 static Sight(color,d){
let c=Theme.B(color);
let g=GamePage.Scope(c,d);
let r=d*0.08;
Theme.At($init(new Ellipse(),$o1=>{$o1.Width=14;$o1.Height=14;$o1.Fill=Theme.B("#FF3038");}),d/2-7,d/2-7,g);
Theme.At($init(new Rectangle(),$o1=>{$o1.Width=d*0.2;$o1.Height=3;$o1.Fill=c;}),d/2-r-d*0.2,d/2-1.5,g);
Theme.At($init(new Rectangle(),$o1=>{$o1.Width=d*0.2;$o1.Height=3;$o1.Fill=c;}),d/2+r,d/2-1.5,g);
Theme.At($init(new Rectangle(),$o1=>{$o1.Width=3;$o1.Height=d*0.2;$o1.Fill=c;}),d/2-1.5,d/2-r-d*0.2,g);
Theme.At($init(new Rectangle(),$o1=>{$o1.Width=3;$o1.Height=d*0.2;$o1.Fill=c;}),d/2-1.5,d/2+r,g);
return g;
}
 FxFaces(e,who){
this.Begin("#FF4A0A0E","#FF120203");
let rnd=new Random();
let c=new Point(GamePage.VX,400),t=new Point(GamePage.VX-GamePage.TW*0.27,420);
let fold=$L.ToArray($L.Select($L.Range(0,14),((i)=>this.Hid($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW/14+2;$o1.Height=880;$o1.Fill=new LinearGradientBrush($init(new GradientStopCollection(),$o2=>{$o2.Add(new GradientStop(GamePage.Hex("#FF3A0508"),0));$o2.Add(new GradientStop(GamePage.Hex("#FFA0161C"),0.45));$o2.Add(new GradientStop(GamePage.Hex("#FF2A0306"),1));}),new Point(0,0),new Point(1,0));}),new Point(GamePage.TW*(i+0.5)/14,430)))));
let spot=this.Hid(this.Glow(Theme.B("#FFE0A0"),1050),c);
let w=Math.max(1690,GamePage.TW*1.5);
let art=this.Hid(GamePage.Bust(Role.QiBai,w),c);
let dusk=this.Dusk(0.5);
let mask=$L.ToArray($L.Select($L.Range(0,4),((i)=>this.Hid(GamePage.Pic("特效_臉譜"+(i+1),430,544),c))));
let sleeve=this.Hid(GamePage.Sized(900,1100,$init(new Path(),$o1=>{$o1.Data=Geometry.Parse("M260,0 C420,180 380,420 560,560 C700,680 640,900 760,1100 L240,1100 C300,900 120,760 160,560 C200,360 60,200 0,0Z");$o1.Fill=new LinearGradientBrush($init(new GradientStopCollection(),$o2=>{$o2.Add(new GradientStop(GamePage.Hex("#FF12060A"),0));$o2.Add(new GradientStop(GamePage.Hex("#FF7A1A2A"),0.35));$o2.Add(new GradientStop(GamePage.Hex("#FF1C080E"),0.6));$o2.Add(new GradientStop(GamePage.Hex("#FF8A2030"),0.85));$o2.Add(new GradientStop(GamePage.Hex("#FF14060A"),1));}),new Point(0,0),new Point(1,0.15));$o1.Stroke=Theme.B("#E0B050");$o1.StrokeThickness=7;})),c);
let burst=this.Hid($init(new Ellipse(),$o1=>{$o1.Width=640;$o1.Height=640;$o1.Stroke=Theme.B("#FFD870");$o1.StrokeThickness=9;}),c);
let shade=this.Hid($init(new Rectangle(),$o1=>{$o1.Width=420;$o1.Height=560;$o1.Fill=new RadialGradientBrush(GamePage.Hex("#D0000000"),GamePage.Hex("#00000000"));}),t);
let foe=this.Hid(this.Prey(e.Target,236),t);
let hx=this.Hid($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW*2.4;$o1.Height=3;$o1.Fill=Theme.B("#FFE2A0");}),t);
let hy=this.Hid($init(new Rectangle(),$o1=>{$o1.Width=3;$o1.Height=2000;$o1.Fill=Theme.B("#FFE2A0");}),t);
let aim=this.Hid(GamePage.Sight("#FFE2A0",330),t);
let hot=this.Hid(GamePage.Sight("#FF3038",330),t);
let ring=this.Hid($init(new Ellipse(),$o1=>{$o1.Width=460;$o1.Height=460;$o1.Stroke=Theme.B("#FFE2A0");$o1.StrokeThickness=9;}),t);
let sw=[1580,1960,2300,2620];
return this.Go(e,who,5400,1150,"1180:特效_小鑼 1580:特效_小鑼 1960:特效_小鑼 2300:特效_小鑼 2620:特效_小鑼 3240:特效_瞄準 4060:特效_上膛",((m)=>{
let on=GamePage.Ease(GamePage.Part(m,1080,1300)),end=1-GamePage.Part(m,5050,5350),real=m>=2620?1:0;
for(let q of $it(fold)){q.Fade(on*end);}
spot.Fade(0.6*on*end*(1-0.6*real));
dusk.Opacity=on*end;
let now=0;
while(now<4&&m>=sw[now]){now++;}
for(let i=0;i<4;i++){
let me0=i===now;
let born=i===0?1150:sw[i-1],pop=GamePage.Rush(m,born,born+200);
mask[i].Fade(me0?on:0);
mask[i].Scale(1.16-0.16*pop);
mask[i].At(new Point(c.X+7*Math.sin(m/90),c.Y+8*Math.sin(m/130)));
mask[i].Rot(3*Math.sin(m/110));
}
let s=(-1);
let flip=false;
for(let i=0;i<4;i++){
let z=GamePage.Part(m,sw[i]-130,sw[i]+150);
if(z>0&&z<1){
s=z;
flip=i%2===1;
}
}
sleeve.Fade(s>=0?1:0);
sleeve.At(new Point(flip?GamePage.TW+420-(GamePage.TW+840)*s:(-420)+(GamePage.TW+840)*s,430));
sleeve.ScaleX(flip?(-1):1,1);
art.Fade(real*end);
let pan=GamePage.Ease(GamePage.Part(m,3000,3380));
GamePage.Look(art,w,0.45,0.26,new Point(c.X+GamePage.TW*0.17*pan,c.Y),1.01+0.03*GamePage.Part(m,2620,3800));
let b=GamePage.Part(m,2640,3100);
burst.Fade(b>0?1-b:0);
burst.Scale(0.4+1.5*GamePage.Ease(b));
let hit=GamePage.Jolt(m,4440,420,16);
foe.At(new Point(t.X-460*(1-pan)+hit,t.Y));
foe.Rot((-4)+hit*0.3);
foe.Fade(pan*end);
shade.At(new Point(t.X-460*(1-pan),t.Y));
shade.Fade(0.8*pan*end);
let eye=new Point(GamePage.VX+GamePage.TW*0.17,330),a1=new Point(t.X-95,t.Y+105),a2=new Point(t.X+60,t.Y-125),face=new Point(t.X,t.Y-62);
let l=GamePage.Rush(m,4440,4560),on2=GamePage.Part(m,3200,3330);
let lit=m>=4440;
let p=m<3560?GamePage.Lerp(eye,a1,GamePage.Ease(GamePage.Part(m,3250,3560))):m<3800?GamePage.Lerp(a1,a2,GamePage.Ease(GamePage.Part(m,3580,3800))):GamePage.Lerp(a2,face,GamePage.Ease(GamePage.Part(m,3820,4020)));
p=new Point(p.X+hit,p.Y);
let size=1.75-0.5*GamePage.Ease(GamePage.Part(m,3250,4020))-0.3*l+0.1*Math.sin(3.1415926535897931*GamePage.Part(m,4160,4290));
aim.At(p);
hot.At(p);
hx.At(p);
hy.At(p);
aim.Scale(size);
hot.Scale(size);
aim.Rot((-50)*(1-GamePage.Ease(GamePage.Part(m,3250,4020))));
aim.Fade(lit?0:on2);
hot.Fade(lit?end:0);
hx.Fade(0.45*on2*(1-l));
hy.Fade(0.45*on2*(1-l));
ring.At(p);
ring.Fade(lit?1-GamePage.Part(m,4440,4840):0);
ring.Scale(0.45+1.1*l);
}));
}
 Prize(w){
let h=w*1.5;
let g=$init(new Canvas(),$o1=>{$o1.Width=w*2.2;$o1.Height=h*1.7;});
let a=this.Glow(Theme.B("#FF3A4A"),w*1.9);
let b=this.Glow(Theme.B("#3A8CFF"),w*1.9);
Canvas.SetLeft(a,-(w)*0.15);
Canvas.SetTop(a,(h*1.7-w*1.9)/2);
Canvas.SetLeft(b,w*0.45);
Canvas.SetTop(b,(h*1.7-w*1.9)/2);
g.Children.Add(a);
g.Children.Add(b);
Theme.At(CardArt.Back(w),w*0.6,h*0.35,g);
Theme.At($init(new Border(),$o1=>{$o1.Width=w+8;$o1.Height=h+8;$o1.CornerRadius=new CornerRadius(9);$o1.BorderThickness=new Thickness(5);$o1.BorderBrush=new LinearGradientBrush(GamePage.Hex("#FFFF5A64"),GamePage.Hex("#FF5AA8FF"),new Point(0,0),new Point(1,0));}),w*0.6-4,h*0.35-4,g);
return g;
}
 FxHawk(e,who){
this.Begin("#FF14203A","#FF03060E");
let rnd=new Random();
let me=this.SeatPos(e.Seat);
let sky=this.Cover(new LinearGradientBrush($init(new GradientStopCollection(),$o1=>{$o1.Add(new GradientStop(GamePage.Hex("#FF060A14"),0));$o1.Add(new GradientStop(GamePage.Hex("#FF14202E"),0.65));$o1.Add(new GradientStop(GamePage.Hex("#FF241E1C"),1));}),new Point(0,0),new Point(0,1)));
let star=this.Bits(40,rnd,((i)=>$init(new Ellipse(),$o1=>{$o1.Width=2+i%3;$o1.Height=2+i%3;$o1.Fill=Brushes.White;})));
let beam=$L.ToArray($L.Select($L.Range(0,3),((i)=>this.Hid(GamePage.Sized(420,1500,$init(new Path(),$o1=>{$o1.Data=Geometry.Parse("M196,1500 L224,1500 L420,0 L0,0Z");$o1.Fill=new LinearGradientBrush(Color.FromArgb(0,220,236,255),Color.FromArgb(120,226,240,255),new Point(0,0),new Point(0,1));})),GamePage.Ctr))));
let cloud=this.Bits(9,rnd,((i)=>GamePage.Smoke(520)));
let fp=new Point(GamePage.VX+GamePage.TW*0.3,300);
let hp=new Point(GamePage.VX-GamePage.TW*0.34,560);
let hero=this.Hid(CardArt.RoleCard(Role.Beret,190),hp);
let foe=this.Hid(this.Prey(e.Target,196),fp);
let desk=$L.ToArray($L.Select([(-108),0,108],((x)=>new Point(fp.X+x,fp.Y+258))));
let own=this.Hid(CardArt.Back(92),desk[0]);
let ripple=$L.ToArray($L.Select($L.Range(0,2),((i)=>this.Hid($init(new Ellipse(),$o1=>{$o1.Width=300;$o1.Height=300;$o1.Stroke=Theme.B("#FFE2A0");$o1.StrokeThickness=6;}),desk[2]))));
let mark=this.Hid(this.Glow(Theme.B("#FFD27A"),260),desk[2]);
let sent=this.Hid(CardArt.Back(92),hp);
let prize=this.Hid(this.Prize(92),desk[1]);
let gap=this.Hid($init(new Border(),$o1=>{$o1.Width=92;$o1.Height=138;$o1.CornerRadius=new CornerRadius(8);$o1.BorderBrush=Theme.B("#90BFD0E8");$o1.BorderThickness=new Thickness(2);$o1.Background=Theme.B("#38000000");}),desk[1]);
let flat=[[(-64),(-96),0,(-96),0,0],[(-64),(-96),(-64),0,0,0],[0,(-96),64,(-96),0,0],[64,(-96),64,0,0,0],[(-64),0,(-64),96,0,0],[64,0,64,96,0,0],[0,96,(-64),96,0,0],[0,96,64,96,0,0],[(-8),(-8),8,(-8),0,8],[(-8),(-8),8,(-8),0,8]];
let bird=[[(-12),(-16),(-86),(-58),(-26),26],[(-86),(-58),(-190),(-14),(-26),26],[12,(-16),86,(-58),26,26],[86,(-58),190,(-14),26,26],[(-24),(-18),0,(-22),0,62],[24,(-18),0,(-22),0,62],[0,46,(-36),104,0,90],[0,46,36,104,0,90],[(-21),(-16),21,(-16),0,(-58)],[(-8),(-38),8,(-38),0,(-16)]];
let tone=["#E2545C","#B8323E","#5C9CEC","#3670C0","#FFF6E0","#DCC8A0","#F2E4C4","#CDB78C","#FFF8E8","#F0B840"];
let fac=$L.ToArray($L.Select(tone,((c)=>$init(new Path(),$o1=>{$o1.Fill=Theme.B(c);$o1.Stroke=Theme.B("#70604028");$o1.StrokeThickness=1;$o1.StrokeLineJoin=PenLineJoin.Round;}))));
let pg=$init(new Canvas(),$o1=>{$o1.Width=440;$o1.Height=440;});
for(let i of $it([6,7,0,1,2,3,4,5,8,9])){
Canvas.SetLeft(fac[i],220);
Canvas.SetTop(fac[i],220);
pg.Children.Add(fac[i]);
}
let aura=this.Hid(this.Glow(Theme.B("#FFF0D0"),520),desk[1]);
let wing=this.Hid(pg,desk[1]);
let dust=this.Bits(30,rnd,((i)=>GamePage.Star(10+i%4*5,i%3===0?"#FFF6D8":i%3===1?"#FF9AA0":"#9AC8FF")));
let Fold=2230,Go0=2880,Land=4020;
return this.Go(e,who,4900,1150,"1300:交牌 1790:抽牌 1830:特效_銀鈴 2230:特效_摺紙 2420:特效_摺紙 2610:特效_摺紙 2880:特效_振翅 3260:特效_振翅 3640:特效_振翅 4060:特效_摺紙 4330:交牌",((m)=>{
let on=GamePage.Ease(GamePage.Part(m,1060,1300)),end=1-GamePage.Ease(GamePage.Part(m,4540,4850)),sh=on*end;
sky.Opacity=sh;
for(let q of $it(star)){
q.S.At(new Point(GamePage.TW*q.R,560*q.P));
q.S.Fade(sh*0.5*(0.4+0.5*Math.abs(Math.sin(m/700+q.W))));
}
for(let i=0;i<cloud.length;i++){
let q=cloud[i];
q.S.At(new Point((GamePage.TW+500)*((q.R+m/42000*(1+q.P))%1)-250,150+330*q.P));
q.S.ScaleX(1.6,0.55);
q.S.Fade(0.2*sh);
}
let fly=GamePage.Part(m,2880,4020),u=GamePage.Ease(fly),v1=1-u;
let from=new Point(desk[1].X,desk[1].Y-120);
let goal=new Point(hp.X+215,hp.Y+6);
let p1=new Point(GamePage.VX+GamePage.TW*0.14,165);
let p2=new Point(GamePage.VX-GamePage.TW*0.14,150);
let cp=fly<=0?GamePage.Lerp(desk[1],from,GamePage.Ease(GamePage.Part(m,2050,2700))):new Point(v1*v1*v1*from.X+3*v1*v1*u*p1.X+3*v1*u*u*p2.X+u*u*u*goal.X,v1*v1*v1*from.Y+3*v1*v1*u*p1.Y+3*v1*u*u*p2.Y+u*u*u*goal.Y);
for(let i=0;i<3;i++){
let bx=GamePage.VX+(i-1)*GamePage.TW*0.34,free=(i-1)*(-8)+24*Math.sin(m/620+i*2.1),aim=Math.atan2(cp.X-bx,900-cp.Y)*180/3.1415926535897931,k=GamePage.Ease(GamePage.Part(m,2780,3230))*(i===1?1:0.85),a=free+(aim-free)*k,r=a*3.1415926535897931/180;
beam[i].At(new Point(bx+Math.sin(r)*750,900-Math.cos(r)*750));
beam[i].Rot(a);
beam[i].Fade(0.75*sh);
}
hero.Fade(sh);
hero.Rot((-4));
foe.Fade(sh);
foe.Rot(3+6*Math.sin(m/38)*(m>2730?1-GamePage.Part(m,2730,3330):0));
own.Fade(sh);
gap.Fade(m>2100?0.9*sh:0);
let s=GamePage.Part(m,1280,1800);
sent.Fade(m>1260?sh:0);
GamePage.Send(sent,hp,desk[2],s,300,1.1,1,360);
let w=GamePage.Part(m,1810,2500);
mark.Fade(m>1800?(0.85-0.35*GamePage.Ease(GamePage.Part(m,2300,2800)))*sh:0);
for(let i=0;i<2;i++){
let z=GamePage.Part(m,1810+i*170,2400+i*170);
ripple[i].Scale(0.2+1.1*GamePage.Ease(z));
ripple[i].Fade(z>0?(1-z)*sh:0);
}
let f1=GamePage.Ease(GamePage.Part(m,2230,2420)),f2=GamePage.Ease(GamePage.Part(m,2420,2610)),f3=GamePage.Ease(GamePage.Part(m,2610,2830)),open=GamePage.Ease(GamePage.Part(m,4040,4280));
f1*=1-open;
f2*=1-open;
f3*=1-open;
let amp=GamePage.Part(m,2790,2910)*(1-GamePage.Part(m,3960,4080)),flap=Math.sin((m-2880)/380*3.1415926535897931*2+1.2);
let card=m<2230||m>4290;
let size=(fly<=0?0.72+0.48*GamePage.Ease(GamePage.Part(m,2130,2880)):1.2+0.45*Math.sin(u*3.1415926535897931));
for(let i=0;i<10;i++){
let a=flat[i];
let b=bird[i];
let k=i%3===0?f1*0.45+f3*0.55:i%3===1?f2*0.5+f3*0.5:f1*0.2+f2*0.3+f3*0.5;
let d="";
for(let j=0;j<3;j++){
let bx=b[j*2],by=b[j*2+1];
if(i<4){
let far=Math.max(0,Math.abs(bx)-30)/160;
by+=amp*flap*92*far;
bx*=1-0.1*amp*Math.abs(flap)*far;
}
d=$s(d)+$s((j===0?"M":" L"))+$s(GamePage.Num0(a[j*2]+(bx-a[j*2])*k))+","+$s(GamePage.Num0(a[j*2+1]+(by-a[j*2+1])*k));
}
fac[i].Data=Geometry.Parse($s(d)+"Z");
fac[i].Opacity=i>=8?f3:1;
}
wing.At(new Point(cp.X,cp.Y-9*flap*amp));
wing.Scale(size);
wing.Rot((-34)*Math.sin(u*3.1415926535897931)*(1-open)-14*amp*(fly>0?1:0)*(1-u));
wing.Fade(card?0:sh);
let lit=Math.max(Math.sin(GamePage.Part(m,2030,2880)*3.1415926535897931),Math.sin(GamePage.Part(m,3970,4470)*3.1415926535897931));
aura.At(cp);
aura.Fade(0.8*lit*sh);
let give=GamePage.Ease(GamePage.Part(m,4330,4620));
prize.At(m<2230?cp:give>0?GamePage.Lerp(goal,me,give):goal);
prize.Scale(m<2230?1+0.1*GamePage.Ease(GamePage.Part(m,2050,2230)):1.64-0.95*give);
prize.Rot(m<2230?4*Math.sin(m/30)*GamePage.Part(m,1950,2050):(-6)*give);
prize.Fade(card?sh:0);
for(let q of $it(dust)){
let z=(m/800*q.V+q.P)%1;
q.S.At(new Point(cp.X+70+160*z+40*Math.cos(q.A),cp.Y+70*Math.sin(q.A)+130*z));
q.S.Scale(1-z);
q.S.Fade(fly>0&&fly<1?0.85*(1-z):0);
}
}));
}
 async FxOpening(nv){
let ms=5200,flip=1250,hit1=2150,hit2=2500,go=4250;
let VW=View.W,mx=VW/2;
let n=nv.Seats.length;
let rnd=new Random();
let L=$init(new Canvas(),$o1=>{$o1.Width=VW;$o1.Height=860;$o1.ClipToBounds=true;$o1.Cursor=Cursors.Hand;});
this.top.Children.Add(L);
$ev(L,"MouseLeftButtonUp",((s,a)=>Anim.Hurry=true));
let add=((e,x,y)=>{
let q=new GamePage_Sprite(L,e,new Point(x,y),1);
q.Fade(0);
return q;
});
let night=$init(new Rectangle(),$o1=>{$o1.Width=VW;$o1.Height=860;$o1.Fill=new RadialGradientBrush(GamePage.Hex("#FF101C24"),GamePage.Hex("#FF020406"));});
L.Children.Add(night);
let red=add(this.Glow(Theme.B("#C8202C"),1100),mx-520,430);
let blue=add(this.Glow(Theme.B("#2464C8"),1100),mx+520,430);
let green=add(this.Glow(Theme.B("#2C8A55"),800),mx,900);
let fog=$L.ToList($L.Select($L.Range(0,7),((i)=>({S:add(GamePage.Smoke(520),0,0),X:VW*i/6,Y:240+rnd.Next(420),V:20+rnd.Next(40),R:rnd.Next(360)}))));
let beam=((w)=>GamePage.Sized(w,1300,$init(new Path(),$o1=>{$o1.Data=Geometry.Parse("M"+$s(GamePage.P(w/2-8))+",0 L"+$s(GamePage.P(w/2+8))+",0 L"+$s(GamePage.P(w))+",1300 L0,1300Z");$o1.Fill=new LinearGradientBrush(GamePage.Hex("#50F4EAD0"),GamePage.Hex("#00F4EAD0"),new Point(0,0),new Point(0,1));})));
let b1=add(beam(420),mx-260,300);
let b2=add(beam(420),mx+260,300);
let up=add($init(new Rectangle(),$o1=>{$o1.Width=VW;$o1.Height=2;$o1.Fill=Theme.Brass;}),mx,212);
let down=add($init(new Rectangle(),$o1=>{$o1.Width=VW;$o1.Height=2;$o1.Fill=Theme.Brass;}),mx,628);
let cw=Math.min(176,(VW-120)/n-16),step=Math.min(cw+26,(VW-120)/n),cy=408;
let cards=[];
let names=[];
let shown=$L.ToList($L.Select(nv.Seats,((s)=>s.Role!==Role.None&&s.RoleUp)));
for(let i=0;i<n;i++){
let x=mx+(i-(n-1)/2)*step;
cards.push([add(CardArt.RoleBack(cw),x,cy),shown[i]?add(CardArt.RoleCard(nv.Seats[i].Role,cw),x,cy):null]);
let t=Theme.Plain(nv.Seats[i].Name,19,i===nv.Me?Theme.Brass:Theme.Paper,true);
t.TextWrapping=TextWrapping.NoWrap;
names.push(add(t,x,cy+cw*0.75+30));
}
let wind=CardArt.Art("標題_風",443.26,367.04);
let voice=CardArt.Art("標題_聲",424.76,481);
let halo=add(this.Glow(Theme.B("#FFE2A8"),1150),mx,400);
let t1=add(wind==null?Theme.Plain("風",330,Theme.Paper,true):$init(new Grid(),$o1=>{$o1.Width=wind.Width;$o1.Height=wind.Height;{let $p2=$o1.Children;$p2.Add(wind);}}),mx-214,372);
let t2=add(voice==null?Theme.Plain("聲",330,Theme.Paper,true):$init(new Grid(),$o1=>{$o1.Width=voice.Width;$o1.Height=voice.Height;{let $p2=$o1.Children;$p2.Add(voice);}}),mx+210,412);
let line=((s,z,b)=>{
let x=Theme.Text(s,z,b,true);
x.TextWrapping=TextWrapping.NoWrap;
return x;
});
let sub=add(line("誰是敵，誰是友？",34,Theme.Paper),mx,704);
let set=add(line(n+" 人局　潛伏 "+nv.Setup[0]+"　軍情 "+nv.Setup[1]+$s((nv.Setup[2]>0?"　醬油 "+nv.Setup[2]:"")),24,Theme.Dim),mx,756);
let dust=$L.ToList($L.Select($L.Range(0,90),((i)=>({S:add($init(new Ellipse(),$o1=>{$o1.Width=3+i%4*2;$o1.Height=3+i%4*2;$o1.Fill=Theme.B(i%3===0?"#FFF6DC":i%3===1?"#D8B46A":"#9DB0B3");}),0,0),A:rnd.NextDouble()*3.1415926535897931*2,V:0.35+rnd.NextDouble(),K:i%2,P:rnd.NextDouble()}))));
let flash=$init(new Rectangle(),$o1=>{$o1.Width=VW;$o1.Height=860;$o1.Fill=Theme.B("#FFF3D8");$o1.Opacity=0;$o1.IsHitTestVisible=false;});
L.Children.Add(flash);
let shake=new TranslateTransform();
L.RenderTransform=shake;
let cue=[({Key:0,Value:"開場_氣氛"}),({Key:2150,Value:"開場_鼓"}),({Key:2500,Value:"開場_鼓"}),({Key:4250,Value:"特效_披風"}),({Key:1310,Value:"翻開角色"})];
for(let i=0;i<n;i++){cue.push(({Key:330+i*95,Value:"傳到下家"}));}
cue=$L.ToList($L.OrderBy(cue,((c)=>c.Key)));
let next=0;
(await Anim.Run(5200,((q)=>{
let m=q*5200,t=m/1000,a0=GamePage.Ease(GamePage.Part(m,0,420)),end=1-GamePage.Ease(GamePage.Part(m,4250,4870));
while(next<cue.length&&m>=cue[next].Key){GamePage.Play1(cue[next++].Value);}
night.Opacity=a0*end;
red.Fade(0.42*a0*end);
red.At(new Point(mx-520+60*Math.sin(t*0.9),430));
blue.Fade(0.42*a0*end);
blue.At(new Point(mx+520-60*Math.sin(t*0.9),430));
green.Fade(0.3*a0*end);
for(let f of $it(fog)){
f.S.At(new Point(f.X+f.V*t,f.Y));
f.S.Rot(f.R+6*t);
f.S.Fade(0.22*a0*end);
}
b1.Rot(16*Math.sin(t*1.1-0.6));
b2.Rot((-16)*Math.sin(t*1-0.3));
b1.Fade(0.42*a0*end);
b2.Fade(0.42*a0*end);
let ln=GamePage.Ease(GamePage.Part(m,120,800))*(1-GamePage.Ease(GamePage.Part(m,2030,2270)));
up.ScaleX(ln,1);
down.ScaleX(ln,1);
up.Fade(ln);
down.Fade(ln);
let dim=GamePage.Ease(GamePage.Part(m,1990,2290)),back=GamePage.Ease(GamePage.Part(m,4250,4510));
for(let i=0;i<n;i++){
let x=mx+(i-(n-1)/2)*step,s0=300+i*95,k=GamePage.Part(m,s0,s0+480),o=1-Math.pow(1-k,4),from=i%2===0?(-360):1220;
let f=GamePage.Part(m,1250+i*60,1250+i*60+300),fl=GamePage.Ease(GamePage.Part(m,4250+i*35,4810+i*35));
let seat=this.SeatPos(i);
let sk=i===nv.Me?1:this.seatK;
let home=i===nv.Me?new Point(166,783):new Point(seat.X+((-90.5))*sk,seat.Y+((-33))*sk);
let small=(i===nv.Me?92:47*sk)/cw;
let px=x,py=from+(cy-from)*o;
px+=(home.X-px)*fl;
py+=(home.Y-py)*fl-Math.sin(fl*3.1415926535897931)*70;
let sc=(1-0.1*dim+0.1*back)*(1+(small-1)*fl),al=GamePage.Part(k,0,0.25)*(1-0.8*dim+0.8*back)*(1-GamePage.Part(m,5080,5200));
let face=shown[i]&&f>=0.5;
let w=shown[i]?Math.abs(Math.cos(f*3.1415926535897931)):1;
let on=cards[i][face?1:0];
if(cards[i][1]!=null){cards[i][face?0:1].Fade(0);}
on.At(new Point(px,py));
on.ScaleX(Math.max(0.02,w)*sc,sc);
on.Rot((1-o)*(i%2===0?(-24):24)+360*fl*(i%2===0?1:(-1))*0);
on.Fade(al);
names[i].Fade(GamePage.Ease(GamePage.Part(m,s0+260,s0+560))*(1-dim));
}
for(let z of $it([({S:t1,H:2150}),({S:t2,H:2500})])){
let k=GamePage.Part(m,z.H-190,z.H),v1=k*k*k;
z.S.Scale((3-2*v1)*(1+0.035*GamePage.Part(m,z.H,4250))*(1+0.5*(1-end)));
z.S.Fade(GamePage.Part(k,0,0.35)*(1-GamePage.Ease(GamePage.Part(m,4250,4630))));
}
halo.Fade(0.34*GamePage.Ease(GamePage.Part(m,2150,2700))*end);
flash.Opacity=m<2150?0:Math.max(0.38*(1-GamePage.Part(m,2150,2320)),m<2500?0:0.5*(1-GamePage.Part(m,2500,2700)));
for(let d of $it(dust)){
let h=d.K===0?2150:2500,k=GamePage.Part(m,h,h+700+900*d.P),r=130+620*d.V*(1-Math.pow(1-k,3));
d.S.At(new Point(mx+(d.K===0?(-214):210)+Math.cos(d.A)*r,400+Math.sin(d.A)*r*0.6+120*k*k));
d.S.Fade(m<h?0:(1-k)*0.9);
}
sub.Fade(GamePage.Ease(GamePage.Part(m,2800,3150))*(1-GamePage.Ease(GamePage.Part(m,4170,4450))));
sub.Scale(1.12-0.12*GamePage.Ease(GamePage.Part(m,2800,3300)));
set.Fade(GamePage.Ease(GamePage.Part(m,3100,3450))*(1-GamePage.Ease(GamePage.Part(m,4170,4450))));
let j1=GamePage.Part(m,2150,2450),j2=GamePage.Part(m,2500,2920);
shake.X=(j1>0&&j1<1?Math.sin(j1*30)*9*(1-j1):0)+(j2>0&&j2<1?Math.sin(j2*38)*14*(1-j2):0);
shake.Y=j2>0&&j2<1?Math.cos(j2*31)*9*(1-j2):0;
}),false));
Anim.Hurry=false;
this.top.Children.Remove(L);
}
 static async Gate(L,swap){
let ms=3000,shut=460,seal=980,open=2120;
let VW=View.W,mx=VW/2,DW=mx+2;
let rnd=new Random();
let done=false;
L.Width=VW;
L.Height=860;
L.ClipToBounds=true;
let add=((e,x,y)=>{
let q=new GamePage_Sprite(L,e,new Point(x,y),1);
q.Fade(0);
return q;
});
let veil=$init(new Rectangle(),$o1=>{$o1.Width=VW;$o1.Height=860;$o1.Fill=Theme.B("#04080A");$o1.Opacity=0;});
L.Children.Add(veil);
let door=((left)=>{
let g=$init(new Grid(),$o1=>{$o1.Width=DW;$o1.Height=860;$o1.ClipToBounds=true;$o1.Background=Theme.B("#0E3A28");});
let im=CardArt.Art("特效_門",DW,860);
if(im!=null){
if(!left){
im.RenderTransformOrigin=new Point(0.5,0.5);
im.RenderTransform=new ScaleTransform((-1),1);
}
g.Children.Add(im);
}
return g;
});
let beam=add($init(new Rectangle(),$o1=>{$o1.Width=900;$o1.Height=860;$o1.Fill=new LinearGradientBrush($init(new GradientStopCollection(),$o2=>{$o2.Add(new GradientStop(GamePage.Hex("#00FFE6B0"),0));$o2.Add(new GradientStop(GamePage.Hex("#D0FFE6B0"),0.5));$o2.Add(new GradientStop(GamePage.Hex("#00FFE6B0"),1));}),new Point(0,0),new Point(1,0));}),mx,430);
let a=add(door(true),mx-DW/2,430);
let b=add(door(false),mx+DW/2,430);
let SW=300,SH=400;
let half=((left)=>{
let g=$init(new Grid(),$o1=>{$o1.Width=300;$o1.Height=400;});
let im=CardArt.Art("特效_盾徽",300,400);
if(im!=null){g.Children.Add(im);}
g.Clip=new RectangleGeometry(left?new Rect(0,0,150,400):new Rect(150,0,150,400));
return g;
});
let ring=$L.ToArray($L.Select($L.Range(0,2),((i)=>add($init(new Ellipse(),$o1=>{$o1.Width=420;$o1.Height=420;$o1.Stroke=Theme.B("#F2D58C");$o1.StrokeThickness=7-i*3;}),mx,380))));
let s1=add(half(true),mx,380);
let s2=add(half(false),mx,380);
let t=Theme.Plain("任務開始",58,Theme.B("#F4E6C4"),true);
t.FontFamily=Theme.Kai;
t.TextWrapping=TextWrapping.NoWrap;
let title=add($init(new Border(),$o1=>{$o1.Child=t;$o1.Background=Theme.B("#C008140F");$o1.BorderBrush=Theme.B("#C49E54");$o1.BorderThickness=new Thickness(0,2,0,2);$o1.Padding=new Thickness(70,6,70,12);}),mx,680);
let bits=$L.ToList($L.Select($L.Range(0,60),((i)=>({S:add($init(new Ellipse(),$o1=>{$o1.Width=3+i%4*2;$o1.Height=3+i%4*2;$o1.Fill=Theme.B(i%2===0?"#F2D58C":"#8FA89A");}),mx,430),Y:rnd.Next(860),D:rnd.Next(2)*2-1,V:0.3+rnd.NextDouble(),P:rnd.NextDouble()}))));
let flash=$init(new Rectangle(),$o1=>{$o1.Width=VW;$o1.Height=860;$o1.Fill=Theme.B("#FFF0CC");$o1.Opacity=0;});
L.Children.Add(flash);
let shake=new TranslateTransform();
L.RenderTransform=shake;
let cue=$L.ToList($L.Select(["0:開始過場"],((x)=>$T.String_Split(x,[":"]))));
let next=0;
try{
(await Anim.Run(3000,((q)=>{
let m=q*3000;
while(next<cue.length&&m>=$T.Double_Parse(cue[next][0])){Sound.Play(cue[next++][1]);}
let c=GamePage.Part(m,0,460),o=GamePage.Part(m,2120,3000),away=m<460?1-c*c*c:m<2120?0:Math.pow(GamePage.Ease(o),1.25);
veil.Opacity=m<2120?0.7*c:0.7*(1-GamePage.Part(m,2120,2380));
a.Fade(1);
b.Fade(1);
a.At(new Point(mx-DW/2-away*(DW+8),430));
b.At(new Point(mx+DW/2+away*(DW+8),430));
if(m>=460&&!done){
done=true;
swap();
}
let k=GamePage.Part(m,740,980),z=k*k*k;
for(let s of $it([s1,s2])){
s.Scale((2.6-1.6*z)*(1+0.02*Math.sin(GamePage.Part(m,980,1180)*3.1415926535897931)));
s.Fade(GamePage.Part(k,0,0.3));
}
s1.At(new Point(mx-away*(m<2120?0:DW+8),380));
s2.At(new Point(mx+away*(m<2120?0:DW+8),380));
for(let i=0;i<2;i++){
let r=GamePage.Part(m,980+i*90,1630+i*90);
ring[i].Scale(0.6+1.9*GamePage.Ease(r));
ring[i].Fade(r>0&&r<1?1-r:0);
}
let w=GamePage.Ease(GamePage.Part(m,1140,1400))*(1-GamePage.Ease(GamePage.Part(m,1990,2160)));
title.ScaleX(Math.max(0.01,w),1);
title.Fade(w);
beam.Fade(m<1920?0:0.95*GamePage.Ease(GamePage.Part(m,1920,2180))*(1-GamePage.Ease(GamePage.Part(m,2370,3000))));
beam.ScaleX(0.02+1.6*GamePage.Ease(GamePage.Part(m,2060,3000)),1);
for(let d of $it(bits)){
let r=GamePage.Part(m,460,880+700*d.P);
d.S.At(new Point(mx+d.D*300*d.V*(1-Math.pow(1-r,3)),d.Y+90*r*r));
d.S.Fade(r>0?1-r:0);
}
flash.Opacity=Math.max(m<460?0:0.35*(1-GamePage.Part(m,460,610)),m<980?0:0.3*(1-GamePage.Part(m,980,1130)));
let j1=GamePage.Part(m,460,800),j2=GamePage.Part(m,980,1240);
shake.X=(j1>0&&j1<1?Math.sin(j1*34)*15*(1-j1):0)+(j2>0&&j2<1?Math.sin(j2*26)*8*(1-j2):0);
shake.Y=j2>0&&j2<1?Math.cos(j2*24)*7*(1-j2):0;
}),false));
}finally{
if(!done){swap();}
}
}
 static Plate(text,line,ink){
let t=Theme.Plain(text,54,Theme.B(ink),true);
t.FontFamily=Theme.Kai;
t.TextWrapping=TextWrapping.NoWrap;
return $init(new Border(),$o1=>{$o1.Child=t;$o1.Background=Theme.B("#D0080D14");$o1.BorderBrush=Theme.B(line);$o1.BorderThickness=new Thickness(0,2,0,2);$o1.Padding=new Thickness(64,6,64,12);});
}
 static async Depart(L,swap){
let ms=3100,full=560,open=2250;
let VW=View.W,mx=VW/2;
let rnd=new Random();
let done=false;
L.Width=VW;
L.Height=860;
L.ClipToBounds=true;
let street=$init(new Canvas(),$o1=>{$o1.Width=VW;$o1.Height=860;$o1.Background=Theme.B("#0A1420");$o1.Opacity=0;$o1.ClipToBounds=true;});
L.Children.Add(street);
let k0=Math.max(VW/1680,0.91005291005291)*1.05;
let bg=CardArt.Art("特效_夜街",1680*k0,945*k0);
let sky=bg==null?null:new GamePage_Sprite(street,bg,new Point(mx,430),1);
let add=((e,x,y)=>{
let q=new GamePage_Sprite(street,e,new Point(x,y),1);
q.Fade(0);
return q;
});
let man=$L.ToArray($L.Select($L.Range(1,2),((i)=>{
let im=CardArt.Art("特效_背影"+i,300,712);
return add((im??new Canvas()),mx,500);
})));
let title=add(GamePage.Plate("撤離","#7E9BB8","#E6EEF5"),mx,775);
let puff=((w,h)=>{
let g=$init(new Grid(),$o1=>{$o1.Width=w;$o1.Height=h;});
let im=CardArt.Art("特效_煙",w,h);
if(im!=null){g.Children.Add(im);}
return g;
});
let fog=$L.ToList($L.Select($L.Range(0,26),((i)=>{
let side=i%2*2-1;
let w=620+rnd.Next(320),y=(-40)+Math.trunc(i/2)*75+rnd.Next((-40),40),x=mx+side*(rnd.NextDouble()*0.5)*VW;
let q=new GamePage_Sprite(L,puff(w,w*0.8),new Point(0,0),1);
q.Fade(0);
q.Rot(rnd.Next(360));
return ({S:q,X:x,Y:y,D:side,P:rnd.NextDouble()*0.25});
})));
let sung=false;
try{
(await Anim.Run(3100,((q)=>{
let m=q*3100;
if(!sung){
sung=true;
Sound.Play("離開過場");
}
if(m>=560&&!done){
done=true;
swap();
}
street.Opacity=m<2250?GamePage.Ease(GamePage.Part(m,120,560)):1-GamePage.Ease(GamePage.Part(m,2310,3020));
if(sky!=null){sky.Scale(1+0.06*GamePage.Part(m,0,3100));}
let w=GamePage.Part(m,260,2500),step=w*7.2,far=1-0.62*Math.pow(w,0.8);
let pose=Math.trunc(step)%2;
let show=GamePage.Part(m,200,480)*(1-GamePage.Ease(GamePage.Part(m,1830,2450)));
for(let i=0;i<2;i++){
man[i].Scale(far);
man[i].At(new Point(mx+Math.sin(step*3.1415926535897931)*3*far,478+(1-w)*30-Math.abs(Math.sin(step*3.1415926535897931))*7*far));
man[i].Fade(i===pose?show:0);
}
let t=GamePage.Ease(GamePage.Part(m,760,1060))*(1-GamePage.Ease(GamePage.Part(m,2050,2310)));
title.ScaleX(Math.max(0.01,t),1);
title.Fade(t);
for(let f of $it(fog)){
let a=GamePage.Ease(GamePage.Part(m,f.P*500,560+f.P*300)),c=GamePage.Ease(GamePage.Part(m,560,1180)),o=GamePage.Ease(GamePage.Part(m,1830,2250)),z=GamePage.Ease(GamePage.Part(m,2330+f.P*500,3100));
f.S.At(new Point(f.X+f.D*((1-a)*900+c*420-o*420+z*800),f.Y));
f.S.Scale(1+0.25*q);
f.S.Fade(Math.max(0,0.95*a*(1-0.86*c)+0.8*o)*(1-z));
}
}),false));
}finally{
if(!done){swap();}
}
}
 static Add(l,e,x,y){
let q=new GamePage_Sprite(l,e,new Point(x,y),1);
q.Fade(0);
return q;
}
 static Piece(name,w,h){
return (CardArt.Art(name,w,h)??$init(new Canvas(),$o1=>{$o1.Width=w;$o1.Height=h;}));
}
 static async Act(L,ms,full,sound,swap,frame){
let done=false,sung=false;
L.Width=View.W;
L.Height=860;
L.ClipToBounds=true;
try{
(await Anim.Run(ms,((q)=>{
let m=q*ms;
if(!sung){
sung=true;
Sound.Play(sound);
}
if(m>=full&&!done){
done=true;
swap();
}
frame(m);
}),false));
}finally{
if(!done){swap();}
}
}
 static async Regroup(L,swap){
let ms=3300,open=2420;
let VW=View.W,mx=VW/2,W=VW*1.02,H=900;
let veil=$init(new Rectangle(),$o1=>{$o1.Width=VW;$o1.Height=860;$o1.Fill=Theme.B("#120C07");$o1.Opacity=0;});
L.Children.Add(veil);
let f=$init(new Canvas(),$o1=>{$o1.Width=W;$o1.Height=H;});
let move=new TranslateTransform();
let turn=new RotateTransform();
let fold=new ScaleTransform();
let skew=new SkewTransform();
f.RenderTransformOrigin=new Point(0,0.5);
f.RenderTransform=$init(new TransformGroup(),$o1=>{{let $p2=$o1.Children;$p2.Add(fold);$p2.Add(skew);$p2.Add(turn);$p2.Add(move);}});
f.Opacity=0;
L.Children.Add(f);
let cover=GamePage.Piece("特效_卷宗",W,H);
f.Children.Add(cover);
let rnd=new Random();
let u=W/1640;
let log=Session.LastLog;
let won=log==null||log.Winners==null?[]:$L.ToList($L.Take(log.Winners,6));
let n=won.length;
let size=n===1?1.75:n===2?1.3:n===3?1.05:n===4?0.98:0.76,gap=n<2?0:Math.min(190,560/(n-1));
let heard=0;
let spot=n===1?[470,530]:n===2?[345,420,620,640]:n===3?[335,360,490,660,655,370]:n===4?[335,340,590,325,345,690,600,680]:[300,360,485,335,665,365,310,660,495,690,670,655];
let photos=$L.ToList($L.Select(won,((w,i)=>{
let r=log.RolesOf[w];
let k=size*u;
let box=$init(new Grid(),$o1=>{$o1.Width=190*k;$o1.Height=236*k;$o1.ClipToBounds=true;});
let im=r!==Role.None?CardArt.Art("角色_"+$s(Names.Of$6(r)),222*k,333*k):CardArt.Identity(log.Factions[w],222*k);
if(im!=null){
im.Margin=new Thickness((-16)*k,0,(-16)*k,0);
im.VerticalAlignment=VerticalAlignment.Top;
box.Children.Add(im);
}
let name=Theme.Plain(log.Players[w],21*k,Theme.B("#2A1D10"),true);
name.FontFamily=Theme.Kai;
name.Width=190*k;
name.Height=30*k;
name.TextAlignment=TextAlignment.Center;
name.TextWrapping=TextWrapping.NoWrap;
name.TextTrimming=TextTrimming.CharacterEllipsis;
name.Margin=new Thickness(0,6*k,0,4*k);
let b=$init(new Border(),$o1=>{$o1.Child=$init(new StackPanel(),$o2=>{{let $p3=$o2.Children;$p3.Add(box);$p3.Add(name);}});$o1.Background=Theme.B("#F3EBD8");$o1.BorderBrush=Theme.B("#F3EBD8");$o1.BorderThickness=new Thickness(11*k,11*k,11*k,2*k);});
let s=GamePage.Add(f,b,spot[i*2]*u,spot[i*2+1]*H/1000);
s.Rot(n===1?(-5):(-8)+i*37%17);
return s;
})));
let stamp=GamePage.Add(f,GamePage.Piece("特效_結案章",430*u,230*u),1130*u,745*H/1000);
stamp.Rot((-11));
(await GamePage.Act(L,3300,560,"回房_結案",swap,((m)=>{
let a=GamePage.Part(m,0,480),e=1-Math.pow(1-a,3),z=GamePage.Ease(GamePage.Part(m,2420,3300)),hit=GamePage.Part(m,1500,1720),land=GamePage.Part(m,480,640);
f.Opacity=Math.min(1,a*6)*(1-GamePage.Part(m,3170,3300));
let jolt=hit>0&&hit<1?Math.sin(hit*26)*7*(1-hit):0;
move.X=-(VW)*0.01+(1-e)*260+jolt;
move.Y=(-4)+(1-e)*980+(land>0&&land<1?Math.sin(land*3.1415926535897931)*5:0);
turn.Angle=(1-e)*13;
fold.ScaleX=Math.max(0.001,Math.cos(z*3.1415926535897931/2));
fold.ScaleY=1+0.16*Math.sin(z*3.1415926535897931/2);
skew.AngleY=(-9)*z;
veil.Opacity=m<2420?GamePage.Ease(GamePage.Part(m,200,520)):1-GamePage.Ease(GamePage.Part(m,2420,2840));
while(heard<n&&m>=720+heard*gap){
heard++;
Sound.Play("回房_照片");
}
for(let i=0;i<n;i++){
let p=GamePage.Part(m,600+i*gap,740+i*gap);
photos[i].Scale(1.7-0.7*p*p);
photos[i].Fade(Math.min(1,p*2.5));
}
let k=GamePage.Part(m,1340,1500);
stamp.Scale(2.8-1.8*k*k*k);
stamp.Fade(k>=1?0.92:k*0.7);
})));
}
 show=0;
 stage=null;
 acting=false;
 leaving=false;
 nowAct="";
 nextAct="";
 nextRun=null;
 static Foe=3;
 static Theater(r,close){
let g=new GamePage(r);
g.SetStage(close);
return g;
}
 leave=null;
 SetStage(close){
this.leave=close;
this.uiLayer.Visibility=Visibility.Collapsed;
let l=["技能_限定"];
for(let s of $it(this.SkillList())){if(s.Value!==Skill.None&&!Roles.IsLimit(s.Value)){l.push("技能_"+$s(Names.Of$5(s.Value)));}}
Sound.Ready(l);
this.Reset();
this.loading=0;
this.StagePanel();
this.Warm();
}
 loading=(-1);
 async Warm(){
(await Sound.Settle(((p)=>{
this.loading=p;
this.StagePanel();
})));
this.loading=(-1);
this.StagePanel();
}
 SkillList(){
let l=[];
for(let line of $it($T.String_Split(Roles.Get(this.show).Skills,["\n"]))){
let name=$T.String_Replace($T.String_Split(line,["："])[0],"（限定）","");
let hit=Skill.None;
for(let i=1;i<=72;i++){if(Names.Of$5(i)===name){hit=i;}}
l.push(({Key:name,Value:hit===Skill.ChengFu?Skill.None:hit}));
}
return l;
}
 Reset(){
let id=900;
let card=((f,c)=>$init(new Card(),$o1=>{$o1.Id=id++;$o1.Func=f;$o1.Color=c;$o1.Trans=Trans.Cipher;}));
let who=[this.show];
$C.addRange(who,$L.Take($L.Where(GamePage.Extras,((r)=>r!==this.show)),6));
if(!GamePage.Man(who[3])){
let m=4;
while(!GamePage.Man(who[m])){m++;}
let t=who[m];
who[m]=who[3];
who[3]=t;
}
let w=$init(new PlayerView(),$o1=>{$o1.Me=0;$o1.Identity=Faction.Bystander;$o1.Turn=0;$o1.Started=true;$o1.UseRoles=true;$o1.DeckCount=60;$o1.DiscardCount=8;$o1.Stack=[];$o1.Setup=[3,3,1];$o1.Mix=$arr(15,0);$o1.Seats=[];});
w.Hand=[card(Func.Lock,CardColor.Red),card(Func.Expose,CardColor.Blue),card(Func.Lure,CardColor.Black)];
for(let i=0;i<7;i++){w.Seats.push($init(new SeatView(),$o1=>{$o1.Name=i===0?Settings.Name:"電腦"+i;$o1.Kind=i===0?SeatKind.Human:SeatKind.Ai;$o1.Level=AiLevel.Normal;$o1.HandCount=3;$o1.Alive=true;$o1.Connected=true;$o1.Identity=i===0?2:(-1);$o1.Role=who[i];$o1.RoleUp=true;$o1.RoleKnown=true;$o1.Spent=[];$o1.Probes=[];$o1.Intel=[card(Func.Decode,i%2===0?CardColor.Red:CardColor.Blue),card(Func.Burn,CardColor.Black)];}));}
this.shownLimit.clear();
this.valorBy=(-1);
this.v=w;
this.fx.Children.Clear();
this.fx.Opacity=1;
this.fx.Clip=null;
this.fx.RenderTransform=Transform.Identity;
this.Render();
}
 static Man(r){
return Roles.Get(r).Sex!==Gender.Female;
}
 Find(man){
return $L.First($L.Range(1,6),((i)=>Roles.Get(this.v.Seats[i].Role).Sex===(man?Gender.Male:Gender.Female)));
}
 StagePanel(){
if(this.show===Role.None){return;}
if(this.stage!=null){this.top.Children.Remove(this.stage);}
let w=View.Side,x=18,bw=w-36,y=20;
let c=this.stage=$init(new Canvas(),$o1=>{$o1.Width=w;$o1.Height=860;$o1.Background=Theme.Ink;});
Theme.At(c,GamePage.TW,0,this.top);
let r=Roles.Get(this.show);
Theme.At(CardArt.RoleCard(this.show,84),x,y,c);
Theme.At(Theme.Text(r.Name,30,Theme.Paper,true),x+100,y+14,c);
let tip=Theme.Text(this.loading>=0?"音效與圖片載入中 "+this.loading+"%，完成後就能播放":"選一個動畫播放，播放中點一下牌桌可以跳過",15,this.loading>=0?Theme.Brass:Theme.Dim);
tip.Width=bw-100;
Theme.At(tip,x+100,y+56,c);
y+=142;
let head=((s)=>{
Theme.At(Theme.Text(s,17,Theme.Brass,true),x,y,c);
y+=29;
});
let row=((key,text,run)=>{
let on=this.nowAct===key;
let b;
if(this.loading>=0&&run!=null){
let wait=Theme.Button(text,(()=>{

}),null,17,bw,40);
wait.Opacity=0.45;
Theme.At(wait,x,y,c);
y+=46;
return;
}
if(run==null){b=$init(new Border(),$o1=>{$o1.Width=bw;$o1.Height=40;$o1.CornerRadius=new CornerRadius(6);$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1);$o1.Child=$init(new TextBlock(),$o2=>{$o2.Text=text;$o2.FontSize=15;$o2.Foreground=Theme.Dim;$o2.HorizontalAlignment=HorizontalAlignment.Center;$o2.VerticalAlignment=VerticalAlignment.Center;});});}
else {b=Theme.Button($s((on?"播放中　":""))+$s(text),(()=>{
if(this.loading<0){this.Act$1(key,run);}
}),on?Theme.BrassDark:null,17,bw,40);}
Theme.At(b,x,y,c);
y+=46;
});
head("角色技能");
for(let s of $it(this.SkillList())){
let k=s;
row(k.Key,k.Value===Skill.None?$s(k.Key)+"（被動，沒有動畫）":$s(k.Key)+$s((Roles.IsLimit(k.Value)?"（限定）":"")),k.Value===Skill.None?null:(()=>this.PlaySkill(k.Value)));
}
y+=8;
head("機密任務勝利");
if(this.show===Role.Perfume){row("任務","沒有機密任務",null);}
else {row("任務",this.show===Role.Viper?"奪走勝利":this.show===Role.Beauty||this.show===Role.Tuxedo?"一同獲勝":"機密任務完成",(()=>this.PlayMission(false)));}
if(this.show===Role.QiBai){row("風度勝利","和風度選中的女性一同獲勝",(()=>this.PlayMission(true)));}
y+=8;
head("其他特殊勝利（所有角色共通）");
row("倖存","最後倖存",(()=>this.PlayLast(false)));
row("殲滅","親手殺光所有對手",(()=>this.PlayLast(true)));
row("敵方","陣營殺光所有對手",$m(this,"PlayWipe"));
Theme.At(Theme.Button("返回圖鑑",$m(this,"Back"),Theme.Red,20,bw,52),x,790,c);
}
 async Act$1(key,run){
this.nextAct=key;
this.nextRun=run;
if(this.acting){
Anim.Hurry=true;
return;
}
this.acting=true;
while(this.nextRun!=null&&!this.leaving){
let go=this.nextRun;
this.nextRun=null;
this.nowAct=this.nextAct;
Anim.Hurry=false;
this.Reset();
this.StagePanel();
let click=$init(new Border(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;$o1.Background=Brushes.Transparent;$o1.Cursor=Cursors.Hand;});
$ev(click,"MouseLeftButtonUp",((s,a)=>Anim.Hurry=true));
this.top.Children.Add(click);
this.fx.Clip=new RectangleGeometry(new Rect(0,0,GamePage.TW,860));
try{
(await go());
(await Anim.Run(320,((x)=>this.fx.Opacity=1-x)));
}catch($e){{let ex=$e;App.Log(ex);}}
this.top.Children.Remove(click);
this.Reset();
}
this.acting=false;
this.nowAct="";
Anim.Hurry=false;
if(this.leaving){
this.leave();
return;
}
this.StagePanel();
}
 Back(){
this.leaving=true;
if(this.acting){Anim.Hurry=true;}
else {this.leave();}
}
 nextId=2000;
 New(c,f=0){
return $init(new Card(),$o1=>{$o1.Id=this.nextId++;$o1.Func=f;$o1.Color=c;$o1.Trans=Trans.Cipher;});
}
 async Do(e,change=null){
(await this.Play(e,this.v));
if(change!=null){change();}
this.fx.Children.Clear();
this.Render();
}
 Cast(s,t=-1){
return this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Skill;$o1.Seat=0;$o1.Target=t;$o1.Skill=s;$o1.Role=this.show;}));
}
 Turn(up){
return this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Flip;$o1.Seat=0;$o1.Flag=up;$o1.Role=this.show;}),(()=>this.v.Seats[0].RoleUp=up));
}
 Draws(seat,n){
let l=$L.ToList($L.Select($L.Range(0,n),((i)=>this.New((i%3),i%2===0?Func.Lock:Func.Decode))));
return this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Draw;$o1.Seat=seat;$o1.Count=n;$o1.Cards=l;}),(()=>{
this.v.Seats[seat].HandCount+=n;
if(seat===0){$C.addRange(this.v.Hand,l);}
}));
}
 Gives(from,to,c){
let k=this.New(c,Func.Burn);
return this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Receive;$o1.Seat=to;$o1.Target=from;$o1.Card=k;}),(()=>this.v.Seats[to].Intel.push(k)));
}
 Moves(from,to,black){
let k=$L.First(this.v.Seats[from].Intel,((x)=>x.Has(CardColor.Black)===black));
$C.remove(this.v.Seats[from].Intel,k);
this.Render();
return this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Receive;$o1.Seat=to;$o1.Target=from;$o1.Card=k;}),(()=>this.v.Seats[to].Intel.push(k)));
}
 Burns(t,s){
let k=$L.First(this.v.Seats[t].Intel,((x)=>x.Has(CardColor.Black)));
return this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Burned;$o1.Seat=0;$o1.Target=t;$o1.Card=k;$o1.Func=Func.Burn;$o1.Skill=s;}),(()=>$C.remove(this.v.Seats[t].Intel,k)));
}
 Hands(from,to,n,f=4){
let l=from===0?$L.ToList($L.Take(this.v.Hand,n)):$L.ToList($L.Select($L.Range(0,n),((i)=>this.New((i%3),f))));
let see=from===0||to===0||to===(-1);
return this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Shift;$o1.Seat=from;$o1.Target=Math.max((-1),to);$o1.From=Zone.Hand;$o1.To=to===(-1)?Zone.Discard:to===(-2)?Zone.Deck:Zone.Hand;$o1.Count=l.length;$o1.Cards=see?l:null;}),(()=>{
this.v.Seats[from].HandCount-=l.length;
if(from===0){for(let c of $it(l)){$C.remove(this.v.Hand,c);}}
if(to>=0){this.v.Seats[to].HandCount+=l.length;}
if(to===0){$C.addRange(this.v.Hand,l);}
}));
}
 Clears(from,to,n){
let l=$L.ToList($L.Take(this.v.Seats[from].Intel,n));
return this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Shift;$o1.Seat=from;$o1.Target=Math.max((-1),to);$o1.From=Zone.Intel;$o1.To=to===(-1)?Zone.Discard:to===(-2)?Zone.Deck:Zone.Hand;$o1.Count=l.length;$o1.Cards=l;}),(()=>{
for(let c of $it(l)){$C.remove(this.v.Seats[from].Intel,c);}
if(to===0){
$C.addRange(this.v.Hand,l);
this.v.Seats[0].HandCount+=l.length;
}
}));
}
 Bares(seat,f){
return this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Unmask;$o1.Seat=seat;$o1.Factions=[f];}),(()=>this.v.Seats[seat].Identity=f));
}
 Uses(f,s,t,c){
return this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.PlayCard;$o1.Seat=0;$o1.Target=t;$o1.StackId=60;$o1.Func=f;$o1.Skill=s;$o1.Card=c;$o1.Role=this.show;}));
}
 Locks(t){
return this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Locked;$o1.Seat=0;$o1.Target=t;}),(()=>this.v.Seats[t].Locked=true));
}
 Passing(from,at,c,open){
this.v.Transit=$init(new TransitView(),$o1=>{$o1.Sender=from;$o1.At=at;$o1.Target=(-1);$o1.Dir=1;$o1.Bound=(-1);$o1.Trans=open?Trans.Text:Trans.Cipher;$o1.FaceUp=open;$o1.Card=open?this.New(c):null;});
this.Render();
}
 Facing(f){
this.v.Stack.push($init(new StackView(),$o1=>{$o1.Id=50;$o1.No=1;$o1.Seat=3;$o1.Target=0;$o1.Func=f;$o1.Card=this.New(CardColor.Blue,f);}));
this.Render();
}
 Negates(f){
return this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Negated;$o1.Seat=0;$o1.Target=3;$o1.Func=f;$o1.Count=50;}),(()=>this.v.Stack.length=0));
}
 async PlaySkill(s){
let R=CardColor.Red,U=CardColor.Blue,K=CardColor.Black;
let hide=[Skill.JiuJi,Skill.XianJi,Skill.JuJi,Skill.XueRan,Skill.JieShang,Skill.QiZu,Skill.SuYi,Skill.FuJi,Skill.JingJue,Skill.WuXian];
if($L.Contains(hide,s)){
this.v.Seats[0].RoleUp=false;
if(s===Skill.WuXian){
this.v.Hand.length=0;
this.v.Seats[0].HandCount=0;
}
this.Render();
}
{let lady;switch(s){
case Skill.JiuJi:
(await this.Cast(s));
(await this.Turn(true));
(await this.Draws(0,2));
break;
case Skill.YiZhi:case Skill.ZaiHou:case Skill.DuoDuo:
(await this.Cast(s,3));
(await this.Gives(0,3,K));
(await this.Gives(0,3,K));
break;
case Skill.XiSheng:
(await this.Cast(s));
(await this.Gives(0,0,K));
(await this.Draws(0,1));
break;
case Skill.XianJi:
(await this.Turn(true));
(await this.Cast(s,3));
(await this.Hands(3,0,3));
(await this.Draws(3,1));
break;
case Skill.HouZhuo:
(await this.Cast(s));
(await this.Gives(4,3,K));
break;
case Skill.HeMou:
(await this.Turn(false));
(await this.Cast(s,3));
(await this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Peek;$o1.Seat=0;$o1.Target=3;$o1.Factions=[Faction.Bystander,Faction.Bureau];})));
break;
case Skill.JuJi:
(await this.Turn(true));
(await this.Cast(s,3));
(await this.Clears(3,(-1),2));
break;
case Skill.FuJi:
(await this.Turn(true));
(await this.Cast(s,3));
(await this.Clears(3,(-2),1));
break;
case Skill.XueRan:
(await this.Turn(true));
(await this.Cast(s,3));
(await this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Reveal;$o1.Seat=0;$o1.Card=this.New(R);$o1.Skill=s;})));
(await this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Reveal;$o1.Seat=0;$o1.Card=this.New(K);$o1.Skill=s;})));
(await this.Gives(0,3,K));
(await this.Gives(0,3,K));
break;
case Skill.JieShang:
this.Passing(2,1,U,true);
(await this.Turn(true));
(await this.Uses(Func.Intercept,s,(-1),null));
(await this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Intercepted;$o1.Seat=0;}),(()=>this.v.Transit.At=0)));
break;
case Skill.JiZhong:
(await this.Cast(s,3));
(await this.Draws(0,1));
(await this.Burns(3,s));
break;
case Skill.QiZu:
(await this.Cast(s));
(await this.Turn(true));
(await this.Draws(0,6));
(await this.Hands(0,(-2),2));
break;
case Skill.FuDi:
(await this.Cast(s));
(await this.Gives(0,0,K));
(await this.Turn(false));
(await this.Gives(0,3,K));
break;
case Skill.SuYi:
this.Passing(2,1,U,false);
(await this.Cast(s));
(await this.Turn(true));
(await this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Decoded;$o1.Seat=0;$o1.Card=this.New(U);$o1.Func=Func.Decode;$o1.Skill=s;})));
(await this.Draws(0,1));
break;
case Skill.DongXi:case Skill.YanHu:
(await this.Cast(s));
(await this.Turn(false));
break;
case Skill.JingJue:
this.Facing(Func.Lock);
(await this.Turn(true));
(await this.Uses(Func.Expose,s,50,null));
(await this.Negates(Func.Lock));
break;
case Skill.FanJi:
this.Facing(Func.Expose);
(await this.Uses(Func.Expose,s,50,null));
(await this.Negates(Func.Expose));
(await this.Hands(3,0,1,Func.Expose));
break;
case Skill.GeQiang:case Skill.GongShou:
(await this.Cast(s));
(await this.Draws(0,2));
(await this.Hands(0,(-2),1));
break;
case Skill.YingXiong:
(await this.Cast(s));
(await this.Draws(0,3));
(await this.Hands(0,(-2),1));
break;
case Skill.TouLong:case Skill.ZaoBi:
this.Passing(2,0,K,true);
(await this.Cast(s));
(await this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Swap;$o1.Seat=0;$o1.Card=this.New(R);$o1.Skill=Skill.TouLong;}),(()=>this.v.Transit.Card=this.New(R))));
break;
case Skill.LianJi:case Skill.BenSe:case Skill.ShaShen:
(await this.Cast(s,3));
(await this.Draws(0,2));
(await this.Gives(0,3,K));
break;
case Skill.YuMou:case Skill.HuanRi:case Skill.BianZhuang:case Skill.TangLang:
(await this.Uses(Func.Lock,s,3,s===Skill.TangLang?null:this.New(s===Skill.HuanRi?K:R,Func.Decode)));
(await this.Locks(3));
break;
case Skill.LengXue:
(await this.Cast(s));
(await this.Uses(Func.Lock,s,3,this.New(K,Func.Lure)));
(await this.Locks(3));
break;
case Skill.MinRui:
(await this.Uses(Func.Lock,Skill.None,3,this.New(R)));
(await this.Cast(s,3));
(await this.Locks(3));
break;
case Skill.JiuMei:
lady=this.Find(false);
(await this.Cast(s,lady));
(await this.Bares(0,Faction.Bystander));
(await this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Rescue;$o1.Seat=0;$o1.Target=lady;$o1.Count=3;$o1.Skill=s;})));
break;
case Skill.LianDong:
(await this.Cast(s));
(await this.Draws(0,3));
(await this.Hands(0,4,1));
break;
case Skill.ShiXue:
(await this.Cast(s));
(await this.Draws(0,4));
(await this.Hands(0,4,1));
break;
case Skill.LiangJian:
(await this.Cast(s));
(await this.Locks(3));
(await this.Locks(5));
break;
case Skill.JingMing:
(await this.Cast(s));
(await this.Draws(0,3));
break;
case Skill.AiQing:
(await this.Bares(0,Faction.Bystander));
(await this.Cast(s));
(await this.Burns(3,s));
(await this.Burns(0,s));
break;
case Skill.KaoWen:case Skill.SouQu:case Skill.YinMou:case Skill.YangMou:
(await this.Cast(s,3));
(await this.Hands(3,0,1));
break;
case Skill.TouTian:
(await this.Cast(s,3));
(await this.Clears(3,0,1));
break;
case Skill.ShouMai:
(await this.Draws(0,1));
(await this.Hands(0,3,4));
(await this.Cast(s,3));
(await this.Moves(3,0,false));
break;
case Skill.ShengDong:
this.Passing(2,2,U,true);
(await this.Turn(false));
(await this.Uses(Func.Lure,s,3,null));
(await this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Lured;$o1.Seat=0;$o1.Target=3;}),(()=>this.v.Seats[3].Lured=true)));
break;
case Skill.WuXian:
(await this.Cast(s));
(await this.Turn(true));
(await this.Draws(0,2));
break;
case Skill.XiaoLi:
(await this.Cast(s,3));
(await this.Gives(0,3,K));
break;
case Skill.YunChou:
(await this.Cast(s));
(await this.Draws(0,1));
break;
case Skill.JieLu:
this.Passing(2,1,K,false);
(await this.Hands(0,(-1),1));
(await this.Cast(s));
(await this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Unveil;$o1.Seat=0;$o1.Card=this.New(K);$o1.Skill=s;}),(()=>{
this.v.Transit.FaceUp=true;
this.v.Transit.Card=this.New(K);
})));
(await this.Draws(0,2));
break;
case Skill.ZhenXiang:
(await this.Cast(s));
(await this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Reveal;$o1.Seat=0;$o1.Target=3;$o1.Skill=s;$o1.Card=$init(new Card(),$o2=>{$o2.Id=this.nextId++;$o2.Func=Func.Probe;$o2.Color=U;$o2.Trans=Trans.Cipher;$o2.ProbeFaction=Faction.Lurker;$o2.ProbeEffect=ProbeEffect.Draw;$o2.ProbeText="我是一個好人";});})));
break;
case Skill.LinWei:
(await this.Cast(s,3));
(await this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.TakeId;$o1.Seat=0;$o1.Target=3;$o1.Factions=[Faction.Bureau];}),(()=>this.v.Identity=Faction.Bureau)));
break;
case Skill.TanPai:
(await this.Cast(s,3));
(await this.Bares(0,Faction.Bystander));
(await this.Bares(3,Faction.Bureau));
break;
case Skill.DianShe:
(await this.Cast(s,3));
(await this.Burns(3,s));
break;
case Skill.MouLiMou:
(await this.Cast(s));
(await this.Gives((-1),0,U));
break;
case Skill.HeiWen:case Skill.ShaYi:
(await this.Cast(s,3));
this.Passing(0,0,K,false);
if(s===Skill.HeiWen){(await this.Locks(3));}
this.v.Transit=null;
this.Render();
(await this.Gives(0,3,K));
break;
case Skill.NiZhuan:
(await this.Cast(s,3));
(await this.Moves(3,0,false));
break;
case Skill.QingDi:
(await this.Cast(s,3));
(await this.Hands(3,0,3));
break;
case Skill.YanXing:
(await this.Cast(s,3));
(await this.Hands(3,(-1),3));
break;
case Skill.GuiJi:
(await this.Cast(s));
(await this.Clears(0,0,1));
break;
case Skill.ChuMai:
$C.insert(this.v.Seats[0].Intel,0,this.New(U,Func.Decode));
this.Render();
(await this.Cast(s,3));
(await this.Clears(0,(-1),2));
(await this.Moves(3,0,false));
break;
case Skill.JiZhi:
(await this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Skill;$o1.Seat=0;$o1.Target=3;$o1.Skill=s;$o1.Func=Func.Burn;$o1.Role=this.show;})));
(await this.Uses(Func.Burn,s,3,this.New(R)));
(await this.Burns(3,Skill.None));
break;
case Skill.XiJie:
(await this.Cast(s));
(await this.Gives(0,0,R));
break;
case Skill.HeJin:
(await this.Cast(s));
(await Anim.Wait(350));
(await this.Do($init(new GameEvent(),$o1=>{$o1.Type=Ev.Guarded;$o1.Seat=0;$o1.Target=0;$o1.Skill=s;$o1.Role=this.show;$o1.Card=this.New(K);$o1.Count=3;})));
break;
case Skill.ChouHen:
(await this.Cast(s,3));
(await this.Hands(0,(-1),3));
(await this.Moves(0,3,true));
break;
default:
(await this.Cast(s,3));
break;
}}
(await Anim.Wait(500));
}
 Win(seat,thief,ways,me,flag){
let f=$L.ToList($L.Select($L.Range(0,7),((i)=>i===0?me:i%2===0?Faction.Lurker:Faction.Bureau)));
this.v.Over=true;
this.v.Identity=me;
for(let i=0;i<7;i++){this.v.Seats[i].Identity=f[i];}
this.Render();
return this.FxVictory($init(new GameEvent(),$o1=>{$o1.Type=Ev.GameOver;$o1.Seat=seat;$o1.Target=thief;$o1.Flag=flag;$o1.Count=6;$o1.Factions=f;$o1.Ways=$L.ToList(ways);$o1.Winners=$L.ToList($L.Where($L.Range(0,7),((i)=>ways[i]!==WinWay.None)));}),this.v,$L.ToList(ways));
}
 PlayMission(escort){
let w=$arr(7,0);
w[0]=WinWay.Mission;
let seat=0,thief=(-1);
if(this.show===Role.Viper){
thief=0;
seat=3;
}
else {if(this.show===Role.Beauty||this.show===Role.Tuxedo){
seat=this.Find(this.show===Role.Beauty);
w[0]=WinWay.Shared;
w[seat]=WinWay.Faction;
}
else {if(escort){w[this.Find(false)]=WinWay.Escort;}}}
return this.Win(seat,thief,w,Faction.Bystander,false);
}
 PlayLast(slay){
let w=$arr(7,0);
w[0]=WinWay.Last;
for(let i=1;i<7;i++){
this.v.Seats[i].Alive=false;
this.v.Seats[i].Killed=true;
}
return this.Win(0,(-1),w,Faction.Bystander,slay);
}
 PlayWipe(){
let w=$arr(7,0);
for(let i=0;i<7;i++){if(i%2===0){w[i]=WinWay.Wipe;}
else {
this.v.Seats[i].Alive=false;
this.v.Seats[i].Killed=true;
}}
return this.Win(0,(-1),w,Faction.Lurker,false);
}
 static get VX(){
return GamePage.TW/2;
}
 static Tint(r){
return r===Role.None?Theme.Brass:Theme.B(GamePage.RoleTints[r%GamePage.RoleTints.length]);
}
 over=null;
 overPanel(e){
if(e==null){this.redo=null;}
if(this.over!=null){this.top.Children.Remove(this.over);}
this.over=e;
if(e!=null){this.top.Children.Add(e);}
}
 static Play1(s){
if(!Anim.Hurry){Sound.Play(s);}
}
 async FxOver(e,nv){
this.overPanel(null);
let draw=e.Winners.length===0,win=$C.has(e.Winners,nv.Me),steal=e.Target>=0;
let ways=(e.Ways??$L.ToList($L.Select(nv.Seats,((x)=>WinWay.None))));
let mission=GamePage.Seats(ways,[WinWay.Mission]);
let last=GamePage.Seats(ways,[WinWay.Last]);
let solo=!draw&&e.Factions[steal?e.Target:e.Seat]===Faction.Bystander;
let word=((name)=>draw?"平手，沒有贏家":steal?$s(name(e.Target))+"奪走了勝利":!solo?$s(Names.Of$3(e.Factions[e.Seat]))+"獲勝":mission.length>0&&last.length>0?$s($T.String_Join("、",$L.Select($L.Concat(last,mission),name)))+"獲勝":last.length>0?$s(name(last[0]))+$s((e.Flag?"殲滅所有對手，獲勝":"是最後倖存者，獲勝")):$s($T.String_Join("、",$L.Select(mission,name)))+"完成機密任務獲勝");
let title=word($m(this,"NameOf"));
this.Log(draw?"所有人都出局，平手":$s((steal?$s(this.Tag(e.Seat))+"達成勝利條件，但":""))+$s(word($m(this,"Tag"))),Theme.Brass,true);
this.EndLog(e);
for(let i of $it(GamePage.Seats(ways,[WinWay.Shared,WinWay.Escort]))){this.Log($s(this.Tag(i))+"一同獲勝",Theme.Good,true);}
if(!draw){
let click=$init(new Border(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;$o1.Background=Brushes.Transparent;$o1.Cursor=Cursors.Hand;});
$ev(click,"MouseLeftButtonUp",((s,a)=>Anim.Hurry=true));
this.top.Children.Add(click);
this.fx.Clip=new RectangleGeometry(new Rect(0,0,GamePage.TW,860));
try{
(await this.FxVictory(e,nv,ways));
}catch($e){{let ex=$e;App.Log(ex);}}finally{
Anim.Hurry=false;
this.top.Children.Remove(click);
this.fx.RenderTransform=Transform.Identity;
this.fx.Clip=null;
}
let end=this.Put($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;$o1.Fill=Theme.B("#080C11");}),new Point(GamePage.VX,430));
(await Anim.Run(240,((x)=>end.Fade(x))));
}
Sound.Play(win?"勝利":"遊戲結束");
this.redo=(()=>this.ResultPanel(e,nv,ways,title,draw,win,steal));
let g=this.redo();
g.Opacity=0;
this.overPanel(g);
(await Anim.Run(500,((x)=>g.Opacity=x)));
(await Anim.Run(260,((x)=>this.fx.Opacity=1-x)));
this.fx.Children.Clear();
this.fx.Opacity=1;
}
 static Seats(ways,w){
return $L.ToList($L.Where($L.Range(0,ways.length),((i)=>$L.Contains(w,ways[i]))));
}
 async FxVictory(e,nv,ways){
if(e.Target>=0){
(await this.FxSteal(e,nv));
return;
}
let last=GamePage.Seats(ways,[WinWay.Last]);
let mission=GamePage.Seats(ways,[WinWay.Mission]);
let shared=GamePage.Seats(ways,[WinWay.Shared,WinWay.Escort]);
if(last.length>0){
if(e.Flag){(await this.FxSlay(last[0],e,nv));}
else {(await this.FxLast(last[0],e,nv));}
}
if(mission.length===1){(await this.FxMission(mission[0],nv));}
else {if(mission.length>1){(await this.FxMissions(mission,nv));}}
let wipe=GamePage.Seats(ways,[WinWay.Wipe]);
if(wipe.length>0){(await this.FxWipe(wipe,e,nv));}
if(last.length+mission.length+wipe.length===0){(await this.Banner($s(this.NameOf(e.Seat))+"集滿 3 張"+$s((e.Factions[e.Seat]===Faction.Lurker?"紅":"藍"))+"色情報！",1100,Theme.Brass));}
if(shared.length>0){(await this.FxShared(e.Seat,shared,ways,nv));}
}
 async Shade(color="#F2080C11"){
this.fx.Children.Clear();
let q=this.Put($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;$o1.Fill=Theme.B(color);}),new Point(GamePage.VX,430));
q.Fade(0);
let h=this.Put(Theme.Text("點一下畫面可以跳過",15,Theme.Dim),new Point(GamePage.VX,836));
h.Fade(0);
(await Anim.Run(260,((x)=>{
q.Fade(x);
h.Fade(x*0.7);
})));
return q;
}
 Title(s,y,c,size=58){
let t=Theme.Text(s,size,c,true);
t.TextWrapping=TextWrapping.NoWrap;
return this.Put(t,new Point(GamePage.VX,y));
}
 static Face(seat,nv,w){
let s=nv.Seats[seat];
return s.Role!==Role.None?CardArt.RoleCard(s.Role,w):CardArt.Identity(Math.max(0,s.Identity),w);
}
 static RoleName(seat,nv){
return nv.Seats[seat].Role===Role.None||Settings.LogRole&&seat!==nv.Me?"":"（"+$s(Names.Of$6(nv.Seats[seat].Role))+"）";
}
 Glow(c,size){
let k=(c).Color;
let b=new RadialGradientBrush(Color.FromArgb(170,k.R,k.G,k.B),Color.FromArgb(0,k.R,k.G,k.B));
return $init(new Ellipse(),$o1=>{$o1.Width=size;$o1.Height=size;$o1.Fill=b;});
}
 async FxSteal(e,nv){
let c=new Point(GamePage.VX,390);
(await this.Shade());
GamePage.Play1("勝利");
let glow=this.Put(this.Glow(Theme.Brass,720),c);
let face=this.Put(GamePage.Face(e.Seat,nv,240),c,0.4);
let t=this.Title($s(this.NameOf(e.Seat))+"達成勝利條件！",110,Theme.Brass);
(await Anim.Run(420,((x)=>{
face.Scale(0.4+0.6*x);
glow.Fade(x);
t.Fade(x);
})));
(await Anim.Wait(900));
GamePage.Play1("勝利_碎裂");
let rnd=new Random();
let broken=new GamePage_BrokenCard((()=>GamePage.Face(e.Seat,nv,240)),[new Point((-22),(-34))],rnd);
let crack=this.Put(broken.Root,c);
face.Kill();
(await Anim.Run(620,((x)=>{
broken.Pose(x*620,(-1));
crack.At(new Point(c.X+Math.sin(x*60)*6*Math.max(0,1-x*2.2),c.Y));
}),false));
(await Anim.Run(850,((x)=>{
broken.Pose(9999,x);
glow.Fade(1-x);
t.Fade(1-Math.min(1,x*2));
t.At(new Point(GamePage.VX,110+60*x));
}),false));
crack.Kill();
(await this.ViperBite(e,nv,c));
}
 async ViperBite(e,nv,c){
let Squint=800,Back=1450,Hit=1830,Snap=2060,Open=2330,End=3150;
let part=((t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))));
let soft=((x)=>x*x*(3-2*x)),fast=((x)=>x*x*x),slow=((x)=>1-Math.pow(1-x,3));
let rnd=new Random();
let green=Theme.B("#6FE08A");
this.fx.Children.Clear();
this.Put($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW+120;$o1.Height=980;$o1.Fill=Theme.B("#070B0D");}),new Point(GamePage.VX,430));
let glow=this.Put(this.Glow(Theme.B("#2FA35A"),860),new Point(GamePage.VX,410));
glow.Fade(0);
let cracks=$L.ToList($L.Select([356,784],((x)=>this.Put(GamePage.Cracks(rnd),new Point(x,470),0))));
let viper=this.Put(GamePage.Face(e.Target,nv,260),new Point(GamePage.VX,410));
viper.Fade(0);
let lines=$L.ToList($L.Select($L.Range(0,34),((i)=>({A:rnd.NextDouble()*3.1415926535897931*2,R:rnd.NextDouble(),L:$init(new Line(),$o1=>{$o1.Stroke=Theme.B("#9FC58A");$o1.StrokeStartLineCap=PenLineCap.Round;$o1.StrokeEndLineCap=PenLineCap.Round;$o1.Opacity=0;})}))));
for(let l of $it(lines)){this.fx.Children.Add(l.L);}
let trail=$L.ToList($L.Select([0.17,0.11,0.055],((k)=>({K:k,S:this.Put(GamePage.EyePair(false,null,null),c)}))));
for(let q of $it(trail)){q.S.Fade(0);}
let lids=[];
let balls=[];
let eyes=this.Put(GamePage.EyePair(true,lids,balls),c);
let up=this.Fangs(true);
let low=this.Fangs(false);
let red=this.Put($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW+120;$o1.Height=980;$o1.Fill=Theme.B("#7A0F1B");}),new Point(GamePage.VX,430));
red.Fade(0);
let word=this.Title("勝利已被奪走",140,green,68);
word.Fade(0);
let sub=this.Title($s(this.NameOf(e.Target))+$s((Settings.LogRole&&e.Target!==this.v.Me?"":"（蝮蛇）"))+"獨自獲勝——沒有任何人死亡",766,Theme.Paper,27);
sub.Fade(0);
let shake=new TranslateTransform();
this.fx.RenderTransform=shake;
let stay=new TranslateTransform();
this.fx.Clip=$init(new RectangleGeometry(new Rect(0,0,GamePage.TW,860)),$o1=>{$o1.Transform=stay;});
let hiss=false,bite=false;
(await Anim.Run(3150,((p)=>{
let t=p*3150;
if(!hiss&&t>150){
hiss=true;
GamePage.Play1("勝利_蝮蛇");
}
if(!bite&&t>1900){
bite=true;
GamePage.Play1("勝利_撲咬");
}
let wake=slow(part(t,0,300)),na=soft(part(t,800,1150)),back=soft(part(t,1450,1830)),rush=part(t,1830,2060),blink=1-Math.sin(part(t,520,670)*3.1415926535897931)*0.95,sw=Math.sin(t/420)*(1-back)*na;
let pose=((s,h)=>{
s.At(new Point(GamePage.VX+sw*34,Anim.Lerp(390-24*back,250,h)));
s.Rot(sw*4);
s.Scale(Anim.Lerp(Anim.Lerp(Anim.Lerp(0.8,0.92,na),0.66,back),6.2,h));
});
let seen=t<2080;
pose(eyes,fast(rush));
eyes.Fade(seen?Math.min(1,wake*3):0);
for(let b of $it(balls)){b.ScaleY=Math.max(0.02,wake*blink);}
for(let l of $it(lids)){l.Y=Anim.Lerp((-14),3,na);}
for(let q of $it(trail)){
pose(q.S,fast(Math.max(0,rush-q.K)));
q.S.Fade(seen&&fast(rush)>0.02?0.42-q.K*1.6:0);
}
let hs=fast(rush);
for(let l of $it(lines)){
let b=300+l.R*150+hs*260,far=b+90+hs*380;
l.L.Opacity=hs>0&&hs<1?0.7*Math.pow(hs,0.4):0;
l.L.StrokeThickness=2+l.R*5;
l.L.X1=GamePage.VX+Math.cos(l.A)*b;
l.L.Y1=430+Math.sin(l.A)*b;
l.L.X2=GamePage.VX+Math.cos(l.A)*far;
l.L.Y2=430+Math.sin(l.A)*far;
}
let shut=Math.pow(part(t,1910,2140),2.4),off=soft(part(t,2330,2750)),w=t-2060-80,sk=w>0&&w<420?(1-w/420)*24:0;
Canvas.SetTop(up,Anim.Lerp(Anim.Lerp((-460),50,shut),(-460),off));
Canvas.SetTop(low,Anim.Lerp(Anim.Lerp(1080,660,shut),1080,off));
up.Opacity=low.Opacity=t>1910?1-off:0;
shake.X=Math.sin(w/11)*sk;
shake.Y=Math.cos(w/14)*sk*0.8;
stay.X=-(shake.X);
stay.Y=-(shake.Y);
red.Fade(w>0?0.55*(1-part(w,0,240)):0);
for(let k of $it(cracks)){
k.Scale(w>0?slow(part(w,0,150)):0);
k.Fade(w>0?1-part(t,2330,2780):0);
}
let y=slow(part(t,2330,3030)),z=slow(part(t,2830,3150));
glow.Fade(y);
viper.Fade(y);
viper.Scale(0.8+0.2*y);
word.Fade(z);
word.Scale(1.6-0.6*z);
sub.Fade(z);
}),false));
(await Anim.Wait(2400));
}
 static EyePair(full,lids,balls){
let g=$init(new Canvas(),$o1=>{$o1.Width=400;$o1.Height=160;});
for(let s of $it([(-1),1])){
let q=$init(new Canvas(),$o1=>{$o1.RenderTransform=$init(new TransformGroup(),$o2=>{{let $p3=$o2.Children;$p3.Add(new ScaleTransform(0.92,0.92));$p3.Add(new RotateTransform((-24)*s));$p3.Add(new TranslateTransform(200+128*s,80));}});});
g.Children.Add(q);
let oval=((o,rx,ry,f)=>{
let x=$init(new Ellipse(),$o1=>{$o1.Width=rx*2;$o1.Height=ry*2;$o1.Fill=f;});
Canvas.SetLeft(x,-(rx));
Canvas.SetTop(x,-(ry));
o.Children.Add(x);
});
let k=ColorConverter.ConvertFromString(full?"#C9E24A":"#D7D23A");
let far=full?58:48,tall=full?45:34;
oval(q,far,tall,$init(new RadialGradientBrush(),$o1=>{{let $p2=$o1.GradientStops;$p2.Add(new GradientStop(Color.FromArgb(190,k.R,k.G,k.B),0.3));$p2.Add(new GradientStop(Color.FromArgb(110,k.R,k.G,k.B),0.6));$p2.Add(new GradientStop(Color.FromArgb(0,k.R,k.G,k.B),1));}}));
if(!full){continue;}
oval(q,35,25,Theme.B("#0A120B"));
let size=new ScaleTransform(1,1);
balls.push(size);
let ball=$init(new Canvas(),$o1=>{$o1.RenderTransform=size;});
q.Children.Add(ball);
oval(ball,30,21,$init(new RadialGradientBrush(),$o1=>{{let $p2=$o1.GradientStops;$p2.Add(new GradientStop(Color.FromRgb(255,246,160),0));$p2.Add(new GradientStop(Color.FromRgb(227,194,46),0.5));$p2.Add(new GradientStop(Color.FromRgb(111,122,18),1));}}));
let pupil=$init(new Canvas(),$o1=>{$o1.RenderTransform=new RotateTransform(20*s);});
oval(pupil,5.5,20,Theme.B("#070906"));
ball.Children.Add(pupil);
let shine=$init(new Canvas(),$o1=>{$o1.RenderTransform=new TranslateTransform((-9),(-8));$o1.Opacity=0.9;});
oval(shine,5,4,Brushes.White);
ball.Children.Add(shine);
let drop=new TranslateTransform();
lids.push(drop);
let lid=$init(new Path(),$o1=>{$o1.Data=Geometry.Parse("M-48,-44H48V-13Q0,-20 -48,-1Z");$o1.Fill=Theme.B("#070B0D");$o1.RenderTransform=$init(new TransformGroup(),$o2=>{{let $p3=$o2.Children;$p3.Add(new ScaleTransform(s,1));$p3.Add(drop);}});});
let clip=$init(new Canvas(),$o1=>{$o1.Clip=new EllipseGeometry(new Point(0,0),34.5,24.5);});
clip.Children.Add(lid);
q.Children.Add(clip);
}
return g;
}
 Fangs(upper){
let g=$init(new Canvas(),$o1=>{$o1.Opacity=0;});
let ivory=$init(new LinearGradientBrush(),$o1=>{$o1.StartPoint=new Point(0,0);$o1.EndPoint=new Point(1,0);{let $p2=$o1.GradientStops;$p2.Add(new GradientStop(Color.FromRgb(93,84,64),0));$p2.Add(new GradientStop(Color.FromRgb(244,236,210),0.3));$p2.Add(new GradientStop(Color.FromRgb(207,196,160),0.5));$p2.Add(new GradientStop(Color.FromRgb(46,40,28),1));}});
for(let x of $it(upper?[330,810]:[440,700])){g.Children.Add($init(new Path(),$o1=>{$o1.Data=Geometry.Parse(upper?"M-44,-30C-62,120 -44,280 26,430C24,290 34,130 46,-30Z":"M-20,10C-24,-70 -14,-150 12,-215C16,-140 22,-60 22,10Z");$o1.Fill=ivory;$o1.OpacityMask=upper?new LinearGradientBrush(Colors.Transparent,Colors.Black,new Point(0,0.065),new Point(0,0.7)):new LinearGradientBrush(Colors.Black,Colors.Transparent,new Point(0,0.33),new Point(0,0.97));$o1.RenderTransform=$init(new TransformGroup(),$o2=>{{let $p3=$o2.Children;$p3.Add(new ScaleTransform(x<GamePage.VX?1:(-1),1));$p3.Add(new TranslateTransform(x,upper?20:(-10)));}});}));}
this.fx.Children.Add(g);
return g;
}
 static Cracks(rnd){
let O=260;
let rays=15;
let g=$init(new Canvas(),$o1=>{$o1.Width=520;$o1.Height=520;});
let ring=[9,24,46,78,120,172,232];
let p=$arr2(15,7);
let reach=$arr(15,0);
for(let i=0;i<15;i++){
let a=(i+(rnd.NextDouble()-0.5)*0.7)*3.1415926535897931*2/15;
reach[i]=i%3===0?6:3+rnd.Next(3);
for(let k=0;k<7;k++){
a+=(rnd.NextDouble()-0.5)*0.13;
let r=ring[k]*(0.86+rnd.NextDouble()*0.28);
p[i][k]=new Point(260+Math.cos(a)*r,260+Math.sin(a)*r);
}
}
let jag=((a,b,w)=>{
let sb=new StringBuilder();
let f=((x)=>$T.Double_ToString(x,"0.0",CultureInfo.InvariantCulture));
let dx=b.X-a.X,dy=b.Y-a.Y;
let n=Math.max(1,Math.trunc((Math.sqrt(dx*dx+dy*dy)/13)));
sb.Append("M"+$s(f(a.X))+","+$s(f(a.Y)));
for(let i=1;i<=n;i++){
let u=i/n,o=i===n?0:(rnd.NextDouble()-0.5)*w;
sb.Append(" L"+$s(f(a.X+dx*u-dy*o))+","+$s(f(a.Y+dy*u+dx*o)));
}
return sb.ToString();
});
let line=((d,w,o)=>{
g.Children.Add($init(new Path(),$o1=>{$o1.Data=Geometry.Parse(d);$o1.Stroke=Theme.B("#FF000000");$o1.StrokeThickness=w+1.4;$o1.Opacity=o*0.9;$o1.StrokeLineJoin=PenLineJoin.Round;$o1.StrokeStartLineCap=PenLineCap.Round;$o1.StrokeEndLineCap=PenLineCap.Round;$o1.RenderTransform=new TranslateTransform(1.2,1.5);}));
g.Children.Add($init(new Path(),$o1=>{$o1.Data=Geometry.Parse(d);$o1.Stroke=Theme.B("#FFE9F1F2");$o1.StrokeThickness=w;$o1.Opacity=o;$o1.StrokeLineJoin=PenLineJoin.Round;$o1.StrokeStartLineCap=PenLineCap.Round;$o1.StrokeEndLineCap=PenLineCap.Round;}));
});
let n1=((x)=>$T.Double_ToString(x,"0.0",CultureInfo.InvariantCulture));
for(let i=0;i<15;i++){for(let k=0;k<5;k++){
let j=(i+1)%15;
if(Math.min(reach[i],reach[j])<=k||rnd.NextDouble()<0.25){continue;}
let shine=(k<2?0.3:0.15)*rnd.NextDouble();
let fill=$init(new LinearGradientBrush(),$o1=>{$o1.StartPoint=new Point(0,0);$o1.EndPoint=new Point(1,1);{let $p2=$o1.GradientStops;$p2.Add(new GradientStop(Color.FromArgb(Math.trunc((255*shine)),214,232,236),0));$p2.Add(new GradientStop(Color.FromArgb(Math.trunc((60*shine)),150,175,182),1));}});
g.Children.Add($init(new Path(),$o1=>{$o1.Fill=fill;$o1.Data=Geometry.Parse("M"+$s($T.String_Join(" L",$L.Select([p[i][k],p[i][k+1],p[j][k+1],p[j][k]],((q)=>$s(n1(q.X))+","+$s(n1(q.Y))))))+"Z");}));
}}
for(let i=0;i<15;i++){
for(let k=0;k<reach[i];k++){line(jag(p[i][k],p[i][k+1],0.16),2.3*Math.pow(0.72,k)+0.35,0.95-0.13*k);}
let j=(i+1)%15;
for(let k=1;k<6;k++){if(Math.min(reach[i],reach[j])>=k&&rnd.NextDouble()<(k<3?0.85:0.5)){line(jag(p[i][k],p[j][k],0.12),1.3*Math.pow(0.8,k)+0.3,0.8-0.1*k);}}
if(rnd.NextDouble()<0.6){
let a=p[i][Math.min(3,reach[i])];
let t=Math.atan2(a.Y-260,a.X-260)+(rnd.NextDouble()<0.5?0.6:(-0.6)),r=24+rnd.NextDouble()*40;
line(jag(a,new Point(a.X+Math.cos(t)*r,a.Y+Math.sin(t)*r),0.2),0.7,0.55);
}
}
for(let i=0;i<26;i++){
let a=rnd.NextDouble()*3.1415926535897931*2,r=4+rnd.NextDouble()*20,z=2+rnd.NextDouble()*4.5,x=260+Math.cos(a)*r,y=260+Math.sin(a)*r,t=rnd.NextDouble()*6;
g.Children.Add($init(new Path(),$o1=>{$o1.Opacity=0.35+0.55*rnd.NextDouble();$o1.Fill=Theme.B("#FFF2F7F8");$o1.Data=Geometry.Parse("M"+$s($T.String_Join(" L",$L.Select($L.Range(0,3),((q)=>$s(n1(x+Math.cos(t+q*2.1)*z))+","+$s(n1(y+Math.sin(t+q*2.1)*z*0.7))))))+"Z");}));
}
return g;
}
 static FW=720;
 static FH=420;
 static FilePage(seat,nv){
let r=Roles.Get(nv.Seats[seat].Role);
let tint=GamePage.Tint(r.Id);
let g=$init(new Canvas(),$o1=>{$o1.Width=720;$o1.Height=420;});
Theme.At($init(new Border(),$o1=>{$o1.Width=200;$o1.Height=44;$o1.Background=Theme.B("#A98142");$o1.CornerRadius=new CornerRadius(10,10,0,0);}),30,(-26),g);
g.Children.Add($init(new Border(),$o1=>{$o1.Width=720;$o1.Height=420;$o1.Background=Theme.B("#A98142");$o1.CornerRadius=new CornerRadius(8);}));
Theme.At($init(new Border(),$o1=>{$o1.Width=688;$o1.Height=388;$o1.Background=Theme.Paper;}),16,16,g);
Theme.At($init(new Border(),$o1=>{$o1.Width=688;$o1.Height=14;$o1.Background=tint;}),16,16,g);
Theme.At(CardArt.RoleCard(r.Id,214),40,56,g);
let p=$init(new StackPanel(),$o1=>{$o1.Width=400;});
Theme.At(p,284,52,g);
p.Children.Add(Theme.Text("機密任務報告",22,tint,true));
p.Children.Add(Theme.Text(GamePage.NameOf$1(seat,nv),34,Theme.InkText,true));
p.Children.Add(Theme.Text(r.Name,24,tint,true));
p.Children.Add($init(new Border(),$o1=>{$o1.Height=2;$o1.Background=Theme.InkText;$o1.Margin=new Thickness(0,12,0,12);}));
let m=Theme.Text(r.Id===Role.Viper?"有人達成勝利條件時沒有玩家死亡":r.Mission,25,Theme.InkText,true);
m.LineHeight=36;
p.Children.Add(m);
return g;
}
 static NameOf$1(seat,nv){
return nv.Seats[seat].Name;
}
 static FileCover(){
let g=$init(new Canvas(),$o1=>{$o1.Width=720;$o1.Height=420;});
g.Children.Add($init(new Border(),$o1=>{$o1.Width=720;$o1.Height=420;$o1.Background=Theme.B("#C9A05A");$o1.BorderBrush=Theme.B("#8F6C33");$o1.BorderThickness=new Thickness(3);$o1.CornerRadius=new CornerRadius(8);}));
Theme.At(Theme.Center(Theme.Text("機密檔案",60,Theme.B("#5A4218"),true),720),0,110,g);
let s=$init(new Border(),$o1=>{$o1.Child=Theme.Text("極機密",40,Theme.B("#A8262E"),true);$o1.BorderBrush=Theme.B("#A8262E");$o1.BorderThickness=new Thickness(5);$o1.CornerRadius=new CornerRadius(6);$o1.Padding=new Thickness(18,4,18,8);$o1.RenderTransform=new RotateTransform((-12));});
Theme.At(s,460,290,g);
return g;
}
 async OpenFile(seat,nv,p,k){
let glow=this.Put(this.Glow(GamePage.Tint(nv.Seats[seat].Role),1000*k),p);
glow.Fade(0);
let page=this.Put(GamePage.FilePage(seat,nv),p,k);
let cover=this.Put(GamePage.FileCover(),p,k);
cover.E.RenderTransformOrigin=new Point(0,0.5);
let dx=360*(1-k);
GamePage.Play1("檔案滑入");
(await Anim.Run(420,((x)=>{
let y=p.Y+700*(1-x);
page.At(new Point(p.X,y));
cover.At(new Point(p.X+dx,y));
})));
(await Anim.Wait(260));
GamePage.Play1("檔案打開");
(await Anim.Run(380,((x)=>{
cover.ScaleX(k*(1-x),k*(1+0.06*x));
glow.Fade(x);
})));
cover.Kill();
(await Anim.Wait(520));
let st=this.Put(GamePage.Stamp("任務完成"),new Point(p.X+170*k,p.Y+128*k),4*k);
st.Rot((-11));
st.Fade(0);
(await Anim.Run(220,((x)=>{
st.Fade(x);
st.Scale((4-2.3*x)*k);
})));
GamePage.Play1("檔案蓋章");
(await Anim.Run(240,((x)=>{
let j=Math.sin(x*26)*6*(1-x)*k;
page.At(new Point(p.X+j,p.Y));
}),false));
}
 async FxMission(seat,nv){
(await this.Shade());
let t=this.Title("機密任務完成",104,GamePage.Tint(nv.Seats[seat].Role));
t.Fade(0);
GamePage.Play1("勝利_機密任務");
(await this.OpenFile(seat,nv,new Point(GamePage.VX,420),1));
(await Anim.Run(260,((x)=>t.Fade(x))));
(await Anim.Wait(2000));
}
 async FxMissions(seats,nv){
(await this.Shade());
let n=seats.length;
let w=Math.min(376,(GamePage.TW-10)/n),k=Math.min(0.5,(w-16)/720);
this.Title("機密任務同時完成",90,Theme.Brass);
for(let i=0;i<n;i++){
(await this.OpenFile(seats[i],nv,new Point(GamePage.VX+(i-(n-1)/2)*w,265),k));
(await Anim.Wait(160));
}
GamePage.Play1("勝利_同時任務");
let g=this.Put(this.Glow(Theme.Brass,900),new Point(GamePage.VX,600));
let cards=$L.ToList($L.Select(seats,((s,i)=>this.Put(GamePage.Face(s,nv,190),new Point(GamePage.VX+(i-(n-1)/2)*210,1050)))));
let t=this.Title($s($T.String_Join("、",$L.Select(seats,$m(this,"NameOf"))))+"　一起獲勝！",792,Theme.Paper,30);
t.Fade(0);
(await Anim.Run(620,((x)=>{
for(let i=0;i<n;i++){cards[i].At(new Point(GamePage.VX+(i-(n-1)/2)*210,1050-440*x));}
g.Fade(x);
})));
(await Anim.Run(240,((x)=>t.Fade(x))));
(await Anim.Wait(2000));
}
 async FxShared(main,shared,ways,nv){
(await this.Shade());
GamePage.Play1("勝利_一同獲勝");
this.Title("一同獲勝",96,Theme.Good);
let n=shared.length+1;
let step=Math.min(330,1100/n);
let order=[main];
for(let i=0;i<shared.length;i++){if(i%2===0){order.push(shared[i]);}
else {$C.insert(order,0,shared[i]);}}
let px=((s)=>GamePage.VX+(order.indexOf(s)-(n-1)/2)*step);
let m=this.Put(GamePage.Face(main,nv,200),new Point(px(main),370),0.5);
this.Put(this.Glow(Theme.Brass,560),new Point(px(main),370));
this.fx.Children.Remove(m.E);
this.fx.Children.Add(m.E);
(await Anim.Run(340,((x)=>m.Scale(0.5+0.5*x))));
this.Caption(main,nv,px(main),"達成勝利條件",Theme.Brass,step);
for(let s of $it(shared)){
let to=px(s),from=to>px(main)?1300:(-160),mx=px(main);
let line=$init(new Line(),$o1=>{$o1.X1=mx;$o1.X2=mx;$o1.Y1=370;$o1.Y2=370;$o1.Stroke=Theme.Good;$o1.StrokeThickness=6;});
this.fx.Children.Insert(2,line);
let c=this.Put(GamePage.Face(s,nv,200),new Point(from,370));
(await Anim.Run(620,((x)=>{
c.At(new Point(Anim.Lerp(from,to,x),370));
})));
GamePage.Play1("救援");
(await Anim.Run(260,((x)=>line.X2=Anim.Lerp(mx,to,x))));
this.Caption(s,nv,to,ways[s]===WinWay.Escort?"被【風度】選中，一同獲勝":"任務達成："+$s(Roles.Get(nv.Seats[s].Role).Mission),Theme.Good,step);
(await this.Ring(new Point(to,370),Theme.Good,330,420));
}
(await Anim.Wait(2100));
}
 Caption(seat,nv,x,why,c,w){
let p=$init(new StackPanel(),$o1=>{$o1.Width=w-24;});
let a=Theme.Text($s(this.NameOf(seat))+$s(GamePage.RoleName(seat,nv)),23,Theme.Paper,true);
a.TextAlignment=TextAlignment.Center;
p.Children.Add(a);
let b=Theme.Text(why,18,c);
b.TextAlignment=TextAlignment.Center;
b.Margin=new Thickness(0,6,0,0);
b.LineHeight=26;
p.Children.Add(b);
Theme.At(p,x-(w-24)/2,545,this.fx);
}
 async FxLast(seat,e,nv){
this.fx.Children.Clear();
let p=this.SeatPos(seat);
this.Put(Theme.Text("點一下畫面可以跳過",15,Theme.Dim),new Point(GamePage.VX,836));
for(let i of $it($L.Select($L.Range(1,nv.Seats.length-1),((k)=>(seat+k)%nv.Seats.length)))){
let me=i===nv.Me;
let off=$init(new RadialGradientBrush(),$o1=>{{let $p2=$o1.GradientStops;$p2.Add(new GradientStop(Color.FromArgb(246,6,10,14),0));$p2.Add(new GradientStop(Color.FromArgb(242,6,10,14),0.8));$p2.Add(new GradientStop(Color.FromArgb(0,6,10,14),1));}});
let d=this.Put($init(new Ellipse(),$o1=>{$o1.Width=(me?344:252*this.seatK)*1.48;$o1.Height=(me?272:158*this.seatK)*1.5;$o1.Fill=off;}),this.SeatPos(i));
d.Fade(0);
GamePage.Play1("勝利_熄燈");
(await Anim.Run(150,((x)=>d.Fade(x))));
(await Anim.Wait(130));
}
let spot=$init(new RadialGradientBrush(),$o1=>{$o1.MappingMode=BrushMappingMode.Absolute;$o1.Center=p;$o1.GradientOrigin=p;$o1.RadiusX=1200;$o1.RadiusY=1000;});
spot.GradientStops.Add(new GradientStop(Color.FromArgb(0,255,236,180),0));
spot.GradientStops.Add(new GradientStop(Color.FromArgb(20,255,236,180),0.6));
spot.GradientStops.Add(new GradientStop(Color.FromArgb(246,6,10,14),1));
let dark=this.Put($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;$o1.Fill=spot;}),new Point(GamePage.VX,430));
dark.Fade(0);
GamePage.Play1("勝利_最後倖存");
(await Anim.Run(700,((x)=>{
dark.Fade(x);
spot.RadiusX=GamePage.TW+60-960*x;
spot.RadiusY=1000-800*x;
})));
(await Anim.Wait(650));
let c=new Point(GamePage.VX,390);
let veil=this.Put($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;$o1.Fill=Theme.B("#EE080C11");}),new Point(GamePage.VX,430));
veil.Fade(0);
let glow=this.Put(this.Glow(Theme.B("#FFE9B0"),760),c);
glow.Fade(0);
let f=this.Put(GamePage.Face(seat,nv,250),p,0.2);
let t=this.Title("最後倖存者",104,Theme.B("#FFE9B0"),64);
t.Fade(0);
let s=this.Title($s(this.NameOf(seat))+$s(GamePage.RoleName(seat,nv))+$s((e.Factions[seat]===Faction.Bystander?"":"　"+$s(Names.Of$3(e.Factions[seat]))+"獲勝")),640,Theme.Paper,32);
s.Fade(0);
(await Anim.Run(620,((x)=>{
let q=GamePage.Lerp(p,c,x);
f.At(q);
f.Scale(0.2+0.8*x);
spot.Center=spot.GradientOrigin=q;
spot.RadiusX=240+160*x;
spot.RadiusY=200+200*x;
veil.Fade(x);
glow.Fade(x);
})));
(await Anim.Run(300,((x)=>{
t.Fade(x);
s.Fade(x);
})));
(await Anim.Wait(1900));
}
 async Curtain(){
(await Anim.Wait(420));
let veil=this.Put($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;$o1.Fill=Theme.B("#F20A0305");}),new Point(GamePage.VX,430));
veil.Fade(0);
let glow=this.Put(this.Glow(Theme.B("#C81E2A"),900),new Point(GamePage.VX,395));
(await Anim.Run(240,((x)=>{
veil.Fade(x);
glow.Fade(x);
})));
for(let l of $it($L.ToList($L.Where($L.OfType(this.fx.Children,FrameworkElement),((x)=>(x instanceof Line)||$as(x.Tag,$T.String)==="shot"))))){this.fx.Children.Remove(l);}
return glow;
}
 async FxSlay(seat,e,nv){
let side=e.Factions[seat];
let c=side===Faction.Lurker?Theme.Glow(CardColor.Red):side===Faction.Bureau?Theme.Glow(CardColor.Blue):Theme.B("#6FD89A");
let w=230;
let red=(await this.Shots([seat],nv));
GamePage.Play1("勝利_殲滅敵方");
let glow=this.Put(this.Glow(c,1000),new Point(GamePage.VX,400));
glow.Fade(0);
let me=this.SeatPos(seat),to=new Point(GamePage.VX,400);
let f=this.Put(GamePage.Face(seat,nv,230),me,0.2);
(await Anim.Run(560,((x)=>{
red.Fade(1-x);
glow.Fade(x);
f.At(GamePage.Lerp(me,to,x));
f.Scale(0.2+0.8*x);
})));
let a=Theme.Text($s(this.NameOf(seat))+$s(GamePage.RoleName(seat,nv)),20,Theme.Paper,true);
a.TextWrapping=TextWrapping.NoWrap;
this.Put(a,new Point(GamePage.VX,596.5));
let t=this.Title("全員殲滅",104,c,74);
t.Fade(0);
(await Anim.Run(220,((x)=>{
t.Fade(x);
t.Scale(2.4-1.4*x);
})));
let u=this.Title("親手擊殺 "+e.Count+" 人，場上再無對手"+$s((side===Faction.Bystander?"":"，"+$s(Names.Of$3(side))+"獲勝")),690,Theme.Paper,30);
u.Fade(0);
(await Anim.Run(260,((x)=>u.Fade(x))));
(await Anim.Wait(2000));
}
 async Shots(alive,nv){
this.fx.Children.Clear();
let rnd=new Random();
let n=nv.Seats.length;
let dim=this.Put($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;$o1.Fill=Theme.B("#A0060A0E");}),new Point(GamePage.VX,430));
this.Put(Theme.Text("點一下畫面可以跳過",15,Theme.Dim),new Point(GamePage.VX,836));
(await Anim.Run(260,((x)=>dim.Fade(x))));
(await Anim.Wait(180));
for(let i of $it($L.Where($L.Select($L.Range(1,n),((k)=>(alive[0]+k)%n)),((k)=>!$C.has(alive,k))))){
let s=this.SeatPos(i),p=new Point(s.X+rnd.Next((-34),35),s.Y+rnd.Next((-14),15));
let w=i===nv.Me?344:252*this.seatK,h=i===nv.Me?272:158*this.seatK;
GamePage.Play1("勝利_槍響");
let dead=this.Put($init(new Border(),$o1=>{$o1.Width=w;$o1.Height=h;$o1.Background=Theme.B("#B8060A0E");$o1.CornerRadius=new CornerRadius(12);$o1.Tag="shot";}),s);
dead.Fade(0);
let hole=this.Put(GamePage.BulletHole(rnd),p,0.3);
let flash=this.Put(this.Glow(Theme.B("#FFE2A0"),300),p);
let sparks=$L.ToList($L.Select($L.Range(0,12),((k)=>({A:rnd.NextDouble()*3.1415926535897931*2,R:50+rnd.NextDouble()*95,S:this.Put($init(new Ellipse(),$o1=>{$o1.Width=5;$o1.Height=5;$o1.Fill=Theme.B(k%3===0?"#FFF3C4":"#FFB347");$o1.Tag="shot";}),p)}))));
let el;
let tt=$C.tryGet(this.seatEl,i,{get v(){return el;},set v($){el=$;}},null)?$as(el.RenderTransform,TranslateTransform):null;
(await Anim.Run(230,((x)=>{
let y=1-(1-x)*(1-x);
hole.Scale(0.3+0.7*Math.min(1,x*5));
flash.Fade(Math.max(0,1-x*2.2));
flash.Scale(0.7+x);
dead.Fade(y);
for(let k of $it(sparks)){
k.S.At(new Point(p.X+Math.cos(k.A)*k.R*y,p.Y+Math.sin(k.A)*k.R*y+34*x*x));
k.S.Fade(1-x);
}
if(tt!=null){tt.X=Math.sin(x*30)*10*(1-x);}
}),false));
flash.Kill();
for(let k of $it(sparks)){k.S.Kill();}
this.Smoke$1(p,rnd);
(await Anim.Wait(70+rnd.Next(90)));
}
return (await this.Curtain());
}
 async Smoke$1(p,rnd){
let b=new RadialGradientBrush(Color.FromArgb(90,200,205,210),Color.FromArgb(0,200,205,210));
let s=this.Put($init(new Ellipse(),$o1=>{$o1.Width=90;$o1.Height=90;$o1.Fill=b;$o1.Tag="shot";}),p,0.4);
let dx=rnd.Next((-20),21);
(await Anim.Run(900,((x)=>{
s.At(new Point(p.X+dx*x,p.Y-62*x));
s.Scale(0.4+0.9*x);
s.Fade(1-x);
}),false));
s.Kill();
}
 static BulletHole(rnd){
let g=$init(new Canvas(),$o1=>{$o1.Width=260;$o1.Height=260;$o1.Tag="shot";});
let s=350+rnd.Next(90);
let i=CardArt.Art("特效_彈孔"+(1+rnd.Next(3)),s,s);
if(i==null){
let o=$init(new Ellipse(),$o1=>{$o1.Width=20;$o1.Height=20;$o1.Fill=Brushes.Black;});
Canvas.SetLeft(o,120);
Canvas.SetTop(o,120);
g.Children.Add(o);
return g;
}
i.RenderTransformOrigin=new Point(0.5,0.5);
i.RenderTransform=new RotateTransform(rnd.Next(360));
Canvas.SetLeft(i,130-s/2);
Canvas.SetTop(i,130-s/2);
g.Children.Add(i);
return g;
}
 async FxWipe(seats,e,nv){
let side=e.Factions[seats[0]];
let c=side===Faction.Lurker?Theme.Glow(CardColor.Red):Theme.Glow(CardColor.Blue);
let n=seats.length;
let w=Math.min(230,1040/n-20),step=w+20;
let red=(await this.Shots(seats,nv));
GamePage.Play1("勝利_殲滅敵方");
let glow=this.Put(this.Glow(c,1000),new Point(GamePage.VX,400));
glow.Fade(0);
let cards=$L.ToList($L.Select(seats,((s)=>this.Put(GamePage.Face(s,nv,w),this.SeatPos(s),0.2))));
(await Anim.Run(560,((x)=>{
red.Fade(1-x);
glow.Fade(x);
for(let i=0;i<n;i++){
cards[i].At(GamePage.Lerp(this.SeatPos(seats[i]),new Point(GamePage.VX+(i-(n-1)/2)*step,400),x));
cards[i].Scale(0.2+0.8*x);
}
})));
for(let i=0;i<n;i++){
let a=Theme.Text(this.NameOf(seats[i]),20,Theme.Paper,true);
a.TextWrapping=TextWrapping.NoWrap;
this.Put(a,new Point(GamePage.VX+(i-(n-1)/2)*step,400+w*0.75+24));
}
let t=this.Title("敵方全滅",104,c,74);
t.Fade(0);
(await Anim.Run(220,((x)=>{
t.Fade(x);
t.Scale(2.4-1.4*x);
})));
let u=this.Title("存活的人都是"+$s(Names.Of$3(side))+"，"+$s(Names.Of$3(side))+"獲勝",690,Theme.Paper,30);
u.Fade(0);
(await Anim.Run(260,((x)=>u.Fade(x))));
(await Anim.Wait(2000));
}
 static JoinTag(to,size){
let t=Theme.Text("換陣營　醬油 → "+$s(Names.Of$3(to)),size,Theme.Brass,true);
t.TextWrapping=TextWrapping.NoWrap;
let b=$init(new Border(),$o1=>{$o1.Child=t;$o1.Background=Theme.Ink;$o1.BorderBrush=Theme.Brass;$o1.BorderThickness=new Thickness(1.5);$o1.CornerRadius=new CornerRadius(11);$o1.Padding=new Thickness(10,1,10,2);});
b.Measure(new Size(400,60));
return b;
}
 ResultPanel(e,nv,ways,title,draw,win,steal){
let g=$init(new Canvas(),$o1=>{$o1.Width=GamePage.TW;$o1.Height=860;$o1.Background=Theme.B("#F00E141A");});
let n=nv.Seats.length;
let t=Theme.Text(title,title.length>16?38:50,draw?Theme.Paper:Theme.Brass,true);
Theme.At(Theme.Center(t,GamePage.TW),0,title.length>16?26:18,g);
if(!draw){Theme.At(Theme.Center(Theme.Text(win?"你獲勝了":"你輸了",24,win?Theme.Good:Theme.Dim,true),GamePage.TW),0,88,g);}
let why=((i)=>steal&&i===e.Seat?"勝利被奪走":steal&&i===e.Target?"奪走勝利":ways[i]===WinWay.Faction?"達成條件":ways[i]===WinWay.Mission?"完成任務":ways[i]===WinWay.Shared||ways[i]===WinWay.Escort?"一同獲勝":ways[i]===WinWay.Wipe?"殲滅敵方":ways[i]===WinWay.Last?(e.Flag?"全員殲滅":"最後倖存"):ways[i]!==WinWay.None?"隊友獲勝":!nv.Seats[i].Alive?(nv.Seats[i].Killed?"死亡":"輸掉"):"");
let spots=[];
let tip=null;
let spot=((i,x,y,w,h,above)=>{
if(e.Factions[i]!==Faction.Bystander||nv.Seats[i].Role===Role.None){return;}
let b=$init(new Border(),$o1=>{$o1.Width=w;$o1.Height=h;$o1.Background=Brushes.Transparent;$o1.Cursor=Cursors.Help;});
Theme.At(b,x,y,g);
spots.push(b);
$ev(b,"MouseLeave",((o,a)=>{
if(tip!=null){
g.Children.Remove(tip);
tip=null;
}
}));
$ev(b,"MouseEnter",((o,a)=>{
if(tip!=null){g.Children.Remove(tip);}
let r=Roles.Get(nv.Seats[i].Role);
let p=$init(new StackPanel(),$o1=>{$o1.Width=340;});
p.Children.Add(Theme.Text($s(r.Name)+"的獲勝條件",17,Theme.Brass,true));
let m=Theme.Text(r.Mission,19,Theme.Paper);
m.Margin=new Thickness(0,5,0,0);
p.Children.Add(m);
tip=$init(new Border(),$o1=>{$o1.Child=p;$o1.Background=Theme.Ink;$o1.BorderBrush=Theme.Brass;$o1.BorderThickness=new Thickness(2);$o1.CornerRadius=new CornerRadius(8);$o1.Padding=new Thickness(16,10,16,13);$o1.IsHitTestVisible=false;});
tip.Measure(new Size(400,400));
Theme.At(tip,Math.max(8,Math.min(1132-tip.DesiredSize.Width,x+w/2-tip.DesiredSize.Width/2)),above?y-tip.DesiredSize.Height-8:y+h+4,g);
}));
});
let lead=steal?e.Target:e.Seat;
let up=$L.ToList($L.OrderBy($L.Where($L.Range(0,n),((i)=>ways[i]!==WinWay.None)),((i)=>i===lead?0:1)));
let low=$L.ToList($L.Where($L.Range(0,n),((i)=>!$C.has(up,i))));
if(up.length>0){
let w=Math.min(250,(GamePage.TW-40)/up.length),cw=Math.min(158,w-46),x0=(GamePage.TW-up.length*w)/2,y=138+(158-cw)*0.75;
let light=this.Glow(Theme.Brass,620);
light.Width=Math.min(GamePage.TW,up.length*w+360);
light.Height=430;
light.Opacity=0.75;
Theme.At(light,(GamePage.TW-light.Width)/2,50,g);
for(let a=0;a<up.length;a++){
let i=up[a];
let x=x0+a*w+(w-cw)/2;
let role=nv.Seats[i].Role!==Role.None;
Theme.At(role?CardArt.RoleCard(nv.Seats[i].Role,cw):CardArt.Identity(e.Factions[i],cw),x,y,g);
Theme.At($init(new Border(),$o1=>{$o1.Width=cw+8;$o1.Height=cw*1.5+8;$o1.BorderBrush=Theme.B("#F2CF7A");$o1.BorderThickness=new Thickness(5);$o1.CornerRadius=new CornerRadius(13);}),x-4,y-4,g);
if(role){Theme.At(CardArt.Identity(e.Factions[i],cw*0.42),x+cw*0.72,y+cw*0.12,g);}
let tag=$init(new Border(),$o1=>{$o1.Child=Theme.Text(why(i),17,Theme.InkText,true);$o1.Background=Theme.Brass;$o1.CornerRadius=new CornerRadius(13);$o1.Padding=new Thickness(13,2,13,4);});
tag.Measure(new Size(300,60));
Theme.At(tag,x+cw/2-tag.DesiredSize.Width/2,y-20,g);
let nm=Theme.Text(i===nv.Me?"你":nv.Seats[i].Name,25,Theme.Paper,true);
Theme.At(Theme.Center(nm,w),x0+a*w,394,g);
Theme.At(Theme.Center(Theme.Text($s((role?$s(Roles.Get(nv.Seats[i].Role).Name)+"・":""))+$s(Names.Of$3(e.Factions[i])),18,Theme.Brass,true),w),x0+a*w,428,g);
if(nv.Seats[i].Joined){
let j=GamePage.JoinTag(e.Factions[i],14);
Theme.At(j,x0+a*w+(w-j.DesiredSize.Width)/2,451,g);
}
spot(i,x0+a*w,y-20,w,474-y,false);
}
}
if(low.length>0){
let y=draw?250:520,w=Math.min(draw?170:158,(GamePage.TW-16)/low.length),cw=Math.min(68,(w-12)/2),x0=(GamePage.TW-low.length*w)/2;
if(!draw){
Theme.At($init(new Rectangle(),$o1=>{$o1.Width=GamePage.TW-80;$o1.Height=1;$o1.Fill=Theme.Line;}),40,489,g);
let h=$init(new Border(),$o1=>{$o1.Child=Theme.Text("其他玩家",17,Theme.Dim,true);$o1.Background=Theme.B("#0E141A");$o1.Padding=new Thickness(14,0,14,0);});
h.Measure(new Size(300,60));
Theme.At(h,GamePage.VX-h.DesiredSize.Width/2,476,g);
}
for(let a=0;a<low.length;a++){
let i=low[a];
let role=nv.Seats[i].Role!==Role.None;
let x=x0+a*w+(w-cw*(role?2:1)-(role?4:0))/2;
Theme.At(CardArt.Identity(e.Factions[i],cw),x,y,g);
if(role){Theme.At(CardArt.RoleCard(nv.Seats[i].Role,cw),x+cw+4,y,g);}
let s=Theme.Text(i===nv.Me?"你":nv.Seats[i].Name,18,Theme.Paper,true);
Theme.At(Theme.Center(s,w),x0+a*w,y+108,g);
if(role){Theme.At(Theme.Center(Theme.Text(Roles.Get(nv.Seats[i].Role).Name,15,Theme.Dim),w),x0+a*w,y+134,g);}
Theme.At(Theme.Center(Theme.Text($s(Names.Of$3(e.Factions[i]))+$s((why(i)===""?"":"・"+$s(why(i)))),15,Theme.Dim),w),x0+a*w,y+(role?155:134),g);
if(nv.Seats[i].Joined){
let j=GamePage.JoinTag(e.Factions[i],13);
Theme.At(j,x0+a*w+(w-j.DesiredSize.Width)/2,y+(role?180:159),g);
}
spot(i,x0+a*w,y,w,176,true);
}
}
if(spots.length>0){Theme.At(Theme.Center(Theme.Text("滑鼠移到醬油玩家上，可以看他的獲勝條件",15,Theme.Dim),GamePage.TW),0,824,g);}
let boss=Session.IsHost;
if(boss){Theme.At(Theme.Button("回到等候室，再來一局",(()=>Session.Send($init(new Msg(),$o1=>{$o1.Kind="again";}))),Theme.Red,22,320,58),GamePage.VX-330,752,g);}
else {
let wait=Theme.Text("等待房主開始下一局",20,Theme.Dim);
wait.Width=320;
wait.TextAlignment=TextAlignment.Center;
Theme.At(wait,GamePage.VX-330,768,g);
}
Theme.At(Theme.Button("查看對局紀錄",$m(this,"OpenHistory"),Theme.B("#4A5F8C"),22,320,58),GamePage.VX+10,752,g);
return g;
}
 constructor(demo=-1){super();this.show=demo;
this.Background=Theme.Felt;
this.Focusable=true;
this.Children.Add(this.table);
for(let l of $it([this.seatLayer,this.midLayer,this.handLayer,this.uiLayer,this.fx,this.top,this.talk])){this.Children.Add(l);}
let pg=$init(new DockPanel(),$o1=>{$o1.LastChildFill=true;});
DockPanel.SetDock(this.buttons,Dock.Right);
DockPanel.SetDock(this.clock,Dock.Right);
this.clock.Margin=new Thickness(8,0,12,0);
this.clock.VerticalAlignment=VerticalAlignment.Center;
this.prompt.VerticalAlignment=VerticalAlignment.Center;
this.prompt.Margin=new Thickness(18,0,8,0);
pg.Children.Add(this.buttons);
pg.Children.Add(this.clock);
pg.Children.Add(this.prompt);
this.promptBar=$init(new Border(),$o1=>{$o1.Child=pg;$o1.Width=GamePage.HandW;$o1.Height=56;$o1.Background=Theme.Panel;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1.5);$o1.CornerRadius=new CornerRadius(8);});
this.uiLayer.Children.Add(this.promptBar);
this.uiLayer.Children.Add(this.sideBack);
this.turnText.Height=32;
this.turnText.TextWrapping=TextWrapping.NoWrap;
this.uiLayer.Children.Add(this.turnText);
this.logView=$init(new ScrollViewer(),$o1=>{$o1.Content=this.log;$o1.Width=270;$o1.Height=606;$o1.VerticalScrollBarVisibility=ScrollBarVisibility.Hidden;});
this.uiLayer.Children.Add(this.logView);
this.chat=new ChatPanel(true);
this.chat.Resized=(()=>{
let on=Settings.ChatSide&&this.chat.Open;
if(on!==View.Dual){App.Win.SetDual(on);}
else {this.PlaceLog();}
});
this.uiLayer.Children.Add(this.chat);
this.find=MenuPage.Box("",200);
this.find.Height=32;
this.find.FontSize=15;
this.find.MaxLength=20;
this.find.ToolTip="輸入玩家、角色、卡牌或技能名稱，空白隔開可以同時找多個";
$ev(this.find,"TextChanged",((s,e)=>this.Relog()));
$ev(this.find,"KeyDown",((s,e)=>{
if(e.Key===Key.Escape){
e.Handled=true;
this.ToggleFind();
}
}));
this.uiLayer.Children.Add(this.find);
this.haltBtn=Theme.Button("暫停",(()=>this.Halt(!this.halted)),Theme.PanelHi,14,56,30);
if(Session.Single){this.uiLayer.Children.Add(this.haltBtn);}
let hp=$init(new StackPanel(),$o1=>{$o1.VerticalAlignment=VerticalAlignment.Center;});
let ht=Theme.Text("遊戲已暫停",44,Theme.Paper,true);
ht.HorizontalAlignment=HorizontalAlignment.Center;
hp.Children.Add(ht);
let go=Theme.Button("繼續遊戲",(()=>this.Halt(false)),Theme.Red,24,260,62);
go.Margin=new Thickness(0,24,0,0);
hp.Children.Add(go);
this.haltBar.Child=hp;
this.top.Children.Add(this.haltBar);
this.findBtn=Theme.Button("搜尋",$m(this,"ToggleFind"),Theme.PanelHi,14,56,30);
this.uiLayer.Children.Add(this.findBtn);
this.find.Visibility=Visibility.Collapsed;
this.passBox=this.PassToggle();
this.uiLayer.Children.Add(this.passBox);
this.six=[Theme.Button("互動",$m(this,"OpenEmotes"),Theme.B("#2F7D5B"),16,85,44),Theme.Button("試探紀錄",$m(this,"OpenProbes"),Theme.B("#4A5F8C"),16,85,44),Theme.Button("設定",$m(this,"OpenSettings"),null,16,85,44),Theme.Button("角色圖鑑",$m(this,"OpenCodex"),Theme.BrassDark,16,85,44),Theme.Button("遊戲說明",$m(this,"OpenHelp"),Theme.BrassDark,16,85,44),Theme.Button("離開遊戲",$m(this,"Leave"),null,16,85,44)];
for(let i=0;i<6;i++){
this.six[i].Padding=new Thickness(2,0,2,0);
this.uiLayer.Children.Add(this.six[i]);
}
let pt=$init(new StackPanel(),$o1=>{$o1.VerticalAlignment=VerticalAlignment.Center;});
this.pauseText.TextAlignment=TextAlignment.Center;
this.pauseText.HorizontalAlignment=HorizontalAlignment.Center;
pt.Children.Add(this.pauseText);
this.takeOver=Theme.Button("由電腦暫時接手",(()=>Session.Send($init(new Msg(),$o1=>{$o1.Kind="takeover";}))),Theme.Red,22,300,60);
this.takeOver.Margin=new Thickness(0,26,0,0);
pt.Children.Add(this.takeOver);
this.pauseBar=$init(new Border(),$o1=>{$o1.Child=pt;$o1.Width=GamePage.TW;$o1.Height=860;$o1.Background=Theme.B("#C80E141A");$o1.Visibility=Visibility.Collapsed;});
this.top.Children.Add(this.pauseBar);
$ev(this.timer,"Tick",((s,e)=>this.TickClock()));
this.lastTick=$T.DateTime.UtcNow;
if(demo===Role.None){
this.timer.Start();
$ev(App.Win,"PreviewKeyDown",$m(this,"Key"));
}
$ev(Settings,"TextChanged",$m(this,"ApplyText"));
if(demo===Role.None){App.Win.SetDual(Settings.ChatSide);}
$ev(View,"Changed",$m(this,"ApplyText"));
this.ApplyText();}
}
$lazy(GamePage,{
 Tints:()=>["#C98B4B","#5E9C8F","#8C7BB5","#B56E78","#7C9B4E","#5C8DB8","#B0A14A","#A0705A","#6F7F8C"],
 QuickNotes:()=>["潛伏？","軍情？","醬油？","可疑","隊友"],
 LimitText:()=>Theme.B("#D9BC66"),
 LimitButton:()=>Theme.B("#7D6220"),
 ActiveText:()=>Theme.B("#5DB4FF"),
 AutoText:()=>Theme.B("#FF6B6F"),
 GoneText:()=>Theme.B("#737C84"),
 iceCut:()=>["M637,362 611,362 604,365 596,374 589,374 585,371 596,392 597,433 603,426 609,411 623,400 628,386 635,375Z","M565,341 562,354 550,361 546,366 545,413 554,420 567,425 576,436 591,442 597,434 595,390 590,384 581,364Z","M502,334 499,344 502,355 508,362 517,382 528,394 535,408 539,412 545,413 543,401 546,386 545,366 550,360 561,355 565,339 556,336 543,340 511,341Z","M568,287 524,290 513,299 497,306 493,310 501,332 513,341 540,340 552,336 562,336 565,338 568,331 569,316Z","M573,270 568,286 570,301 569,330 565,340 588,373 594,374 609,362 639,361 646,358 647,356 635,343 636,324 633,310 628,303 615,293 612,288 612,279 602,273 582,269Z","M556,185 545,192 536,193 527,199 512,202 497,217 472,222 457,237 455,251 471,275 467,286 472,293 489,307 494,308 513,298 524,289 563,288 568,285 571,274 568,245 574,234 571,224 573,213Z","M572,220 574,236 568,248 572,270 580,268 608,274 612,278 613,289 626,302 629,301 627,285 631,281 644,289 653,290 664,282 674,281 689,273 698,273 704,268 704,254 695,252 687,246 675,244 651,229 639,227 631,222 621,223 613,220 596,222 580,218Z","M707,257 705,257 705,267 700,273 688,274 673,282 663,283 655,290 642,289 633,282 628,284 629,303 633,308 636,319 636,344 648,357 675,364 689,364 699,367 716,358 742,330 746,319 746,312 737,296 727,288Z","M638,362 635,376 624,399 627,409 648,423 667,427 676,435 690,430 700,436 708,437 712,441 711,455 715,454 720,448 721,415 726,401 724,396 711,387 708,379 700,373 699,368 690,365 676,365 649,357Z","M591,443 592,452 598,464 602,481 611,476 624,479 639,477 663,478 683,471 693,470 704,464 712,464 710,454 712,444 708,438 698,436 692,431 687,431 677,436 666,427 649,424 629,412 625,407 624,400 610,411 603,427Z","M537,411 537,419 528,432 526,445 515,454 511,462 499,475 500,483 513,503 532,509 542,521 557,531 562,532 566,521 591,500 602,482 592,454 591,443 576,437 564,424Z","M499,345 485,351 471,369 445,384 432,396 422,399 427,413 419,432 419,442 431,467 431,477 434,482 438,482 445,476 453,477 464,483 478,478 492,479 510,462 514,454 526,444 528,430 536,420 536,410 527,394 518,385 509,365 500,353Z","M467,287 449,288 447,290 447,299 443,306 428,320 407,334 401,347 393,353 408,382 420,392 422,397 432,395 444,384 471,368 485,350 499,344 501,331 493,310 472,294Z","M366,177 353,186 342,187 328,197 305,205 293,218 299,233 300,244 318,279 320,299 314,303 314,310 317,311 329,305 341,307 348,317 365,331 385,338 393,352 401,346 405,336 410,331 427,320 443,305 446,300 447,289 452,286 466,286 470,280 470,275 454,250 457,227 455,216 443,207 392,190Z","M367,174 367,177 377,180 394,190 423,201 433,202 449,210 458,219 457,236 471,222 498,216 512,201 525,199 534,193 546,191 555,185 564,154 556,149 545,146 533,135 522,140 510,125 496,114 490,113 477,118 454,116 435,104 429,103 423,107 416,107 412,111 409,120 401,129 401,143 386,158 379,160Z","M626,66 615,92 590,117 579,137 564,154 556,184 573,211 572,218 592,221 612,219 619,222 633,222 641,227 650,228 677,244 686,245 704,254 720,238 727,223 726,209 728,198 722,186 722,180 739,151 736,132 723,122 711,120 703,114 685,112 666,96 655,82Z","M740,149 723,179 723,187 728,196 727,225 718,242 705,254 711,260 727,287 737,295 746,310 746,322 743,329 756,329 764,333 775,322 792,324 805,308 818,298 829,294 834,294 843,299 852,299 861,294 877,294 888,290 895,291 897,286 894,281 875,264 859,242 837,225 826,211 809,196 791,186 775,185 765,176 760,164 751,155Z","M902,309 894,291 886,291 880,294 863,294 851,300 828,295 816,300 806,308 792,325 774,323 765,333 754,329 743,330 716,359 704,364 699,370 709,379 711,386 720,391 726,400 732,403 737,403 754,393 766,392 777,387 792,390 800,396 810,396 823,388 836,386 850,377 863,374 904,356 907,353 894,339 894,326 902,313Z","M907,354 900,359 865,374 851,377 838,386 825,388 812,396 801,397 790,390 776,388 768,392 753,394 739,403 726,402 722,413 720,450 712,457 712,462 725,477 742,490 751,504 756,520 755,543 765,545 771,542 781,532 783,520 791,515 811,515 823,525 829,522 844,522 854,515 872,519 885,498 881,491 886,475 883,454 896,436 895,418 886,403 886,399 900,377 901,367Z","M752,508 742,491 711,464 703,465 695,470 682,472 668,478 621,479 610,477 601,484 592,500 565,524 562,533 562,546 566,576 570,583 624,582 636,575 648,574 666,584 676,584 709,569 721,570 729,566 738,566 744,569 746,556 755,543 756,522Z","M562,534 542,522 531,509 513,504 503,491 499,476 491,480 477,479 470,483 462,483 454,478 444,477 435,483 443,487 446,492 445,497 437,506 435,520 422,535 411,536 405,542 400,556 400,566 394,574 396,589 382,608 378,617 378,623 386,633 424,622 455,627 477,625 488,618 513,620 525,625 549,629 569,590 569,582 563,565Z","M275,437 269,443 276,448 296,500 312,520 316,537 324,547 329,559 340,568 343,575 355,586 358,599 377,622 382,607 396,587 393,576 399,566 400,553 406,539 412,535 421,535 433,522 437,505 445,495 444,489 432,481 430,466 421,449 397,451 386,456 374,456 353,448 326,446 302,434Z","M288,337 283,349 283,366 274,387 275,401 273,412 276,419 276,436 300,433 328,446 355,448 377,456 384,456 399,450 410,451 420,448 418,434 426,415 426,408 420,393 408,383 391,352 390,345 385,339 364,331 337,306 328,306 315,312Z","M1134,482 1127,474 1124,463 1106,437 1088,419 1085,412 1084,398 1069,382 1061,379 1046,364 1042,356 1024,340 1012,338 998,346 985,350 942,346 931,347 907,355 902,366 901,376 887,398 887,403 893,411 896,420 896,439 883,456 886,477 882,485 882,492 885,500 872,521 876,531 887,535 913,527 920,527 929,531 955,530 964,520 980,510 1003,507 1011,511 1025,511 1042,506 1055,494 1073,487 1091,486 1097,489 1104,489 1114,486 1125,486Z","M796,515 787,517 783,521 781,533 771,543 767,545 755,544 746,558 745,569 755,589 756,598 747,622 728,635 724,641 727,690 720,715 724,733 719,744 725,753 725,765 743,781 762,790 766,795 769,806 773,810 785,815 801,826 807,842 817,853 816,858 809,859 841,859 845,853 852,851 867,832 874,798 873,788 875,782 895,763 894,731 896,720 907,700 908,666 923,630 920,615 921,590 909,573 889,560 882,542 873,528 872,520 861,516 853,516 844,523 831,522 821,525 812,516Z","M744,569 736,566 723,570 711,569 688,581 674,585 664,584 645,574 638,575 622,583 596,584 585,582 570,584 569,592 551,629 556,631 564,641 571,677 580,687 588,691 594,699 594,711 600,721 603,738 625,762 641,756 664,757 676,763 696,756 717,758 724,761 724,752 718,744 723,734 723,725 719,716 727,686 723,643 728,634 747,621 755,600 754,588Z","M562,638 550,629 527,626 515,621 487,619 475,626 466,625 459,627 443,627 431,623 422,623 407,629 389,632 373,645 360,665 360,688 353,706 319,738 319,749 307,759 305,764 311,772 322,772 326,775 324,790 327,797 356,825 368,831 405,831 417,828 462,824 486,828 500,836 511,835 519,842 527,838 541,840 558,831 580,804 594,797 615,778 625,763 603,739 599,720 594,713 594,703 591,695 579,687 571,678Z","M257,443 251,447 245,460 234,466 213,472 187,497 173,502 159,503 150,510 145,532 139,542 139,553 120,575 117,587 133,591 148,599 170,604 188,625 202,622 207,626 219,629 224,634 235,657 237,680 242,684 261,684 274,689 281,697 290,715 304,728 319,737 352,706 359,689 358,672 360,663 373,644 385,633 358,600 355,587 343,576 339,568 328,559 322,545 314,534 309,516 299,507 275,448 268,443Z","M284,342 274,343 245,329 222,323 201,325 182,337 160,342 154,341 146,332 146,342 153,356 157,372 154,379 139,395 137,413 144,431 144,441 152,450 152,460 158,473 160,484 159,503 175,501 187,496 210,473 235,465 245,459 253,444 268,442 274,438 276,421 272,411 274,402 273,388 282,367Z","M119,139 112,150 95,165 91,191 96,199 97,207 108,232 109,248 126,280 132,287 136,300 144,313 146,331 154,340 161,341 183,336 199,325 225,323 244,328 273,342 284,342 314,312 313,303 319,299 318,281 299,243 299,235 293,218 283,213 260,216 245,205 208,193 197,178 175,168 168,157 158,151 156,141 148,136 136,133Z","M161,0 161,14 154,24 156,66 143,88 145,101 138,114 137,132 154,138 158,143 159,151 168,156 175,167 194,175 211,194 247,205 262,216 268,216 276,212 293,216 304,205 326,197 341,187 358,183 378,160 388,156 400,143 400,129 416,107 416,99 409,88 409,72 399,53 389,45 390,29 396,16 397,0Z","M398,0 396,19 391,27 389,43 399,52 410,73 410,89 417,100 418,107 431,102 456,116 479,117 487,113 495,113 504,118 521,139 529,135 535,135 546,146 564,153 578,137 589,117 606,102 621,80 625,66 607,41 606,13 602,0Z","M602,0 606,10 607,39 626,66 655,81 666,95 685,111 702,113 713,120 726,123 735,130 750,121 754,111 765,99 778,96 801,85 810,72 819,71 830,56 840,55 852,45 871,42 885,30 886,10 882,0Z","M886,30 870,43 851,46 842,55 830,57 820,71 808,74 801,86 777,97 766,99 754,112 751,121 736,130 740,148 752,155 760,163 765,175 776,185 791,185 809,195 830,214 838,225 854,236 876,264 899,285 908,277 926,253 930,242 935,236 937,229 936,197 941,182 984,145 990,129 990,119 986,109 980,102 982,84 977,79 983,71 983,64 975,62 955,72 938,55 934,46 918,35Z","M1129,235 1108,212 1080,205 1070,197 1056,192 1049,187 1043,170 1019,159 1013,152 998,150 987,142 971,159 948,175 940,185 936,201 938,220 936,235 924,257 908,278 896,289 896,294 902,307 902,315 895,325 895,340 907,353 933,346 988,349 1014,337 1022,338 1032,345 1039,338 1050,335 1054,331 1063,310 1079,291 1095,284 1120,258 1129,241Z","M862,838 886,828 894,828 910,834 924,833 950,815 966,810 979,810 988,806 1012,786 1022,785 1047,776 1065,760 1101,757 1116,752 1127,744 1137,741 1139,739 1139,660 1105,647 1083,648 1064,642 1053,630 1046,627 1019,629 1009,632 990,618 983,616 969,619 958,618 941,613 922,603 920,613 923,622 923,633 909,665 909,679 906,687 908,699 897,719 895,729 896,763 878,779 874,786 874,802 870,815 869,830Z","M517,859 815,858 817,855 806,842 804,833 797,823 772,810 768,806 765,794 761,790 742,781 722,761 699,756 680,763 674,763 666,758 643,756 626,762 624,768 615,779 595,797 581,804 570,815 558,832 543,840 523,840 520,843 520,852Z","M352,822 352,835 357,853 355,859 517,859 519,854 519,843 509,835 497,836 483,828 454,825 403,832 388,830 372,832 366,831Z","M318,738 290,716 279,695 274,690 264,685 240,684 236,680 237,665 225,637 218,629 208,627 201,622 191,626 186,625 177,612 167,603 149,600 131,591 114,588 102,595 62,591 46,595 32,603 0,605 0,859 137,859 155,827 160,822 185,811 192,804 207,795 218,791 228,791 250,801 286,782 303,767 306,759 317,751 319,747Z","M0,377 0,605 33,602 47,594 58,591 103,594 117,587 119,575 138,554 138,543 145,530 147,514 158,503 160,487 157,471 152,462 151,449 144,442 143,431 129,420 103,412 88,413 76,404 52,401 19,385 11,379Z","M0,196 0,377 10,378 51,400 75,403 91,413 102,411 128,419 142,428 137,417 138,397 140,391 154,378 156,367 145,341 144,315 136,302 132,288 125,280 109,249 107,231 90,190 94,167 80,174 68,177 33,201 25,199 11,200 7,196Z","M161,0 0,0 0,196 7,195 13,200 18,198 34,200 65,178 93,167 100,158 111,150 119,138 137,132 138,111 144,103 143,86 155,67 153,26 161,12Z","M882,0 887,11 885,19 886,29 917,34 932,43 938,54 954,71 961,70 976,61 984,63 991,52 1009,47 1013,38 1024,30 1035,17 1043,14 1052,14 1060,0Z","M1061,0 1052,15 1036,17 1024,31 1014,38 1007,49 993,52 987,57 984,63 984,70 978,77 983,84 980,100 988,111 991,121 987,141 993,147 1012,151 1022,160 1043,169 1046,172 1047,181 1051,188 1068,195 1082,205 1109,212 1131,237 1139,240 1139,0Z","M1131,237 1121,258 1096,284 1075,296 1064,310 1055,331 1050,336 1039,339 1032,346 1061,378 1069,381 1084,397 1087,416 1106,436 1125,463 1128,474 1139,484 1139,241Z","M1139,659 1139,485 1136,483 1102,490 1088,486 1072,488 1056,494 1046,505 1028,511 1012,512 998,507 979,511 969,517 954,531 927,531 921,528 912,528 891,535 884,535 875,531 881,539 889,559 914,577 922,591 922,602 943,613 961,618 989,617 997,621 1008,631 1044,626 1054,630 1069,644 1079,647 1108,647Z","M356,851 352,838 350,819 332,804 325,795 325,775 323,773 312,773 305,765 287,782 253,801 246,801 233,793 224,791 210,794 186,811 161,822 154,830 138,859 355,859Z","M1139,740 1125,746 1118,752 1100,758 1067,760 1060,764 1050,775 1040,780 1010,788 986,808 977,811 964,811 949,816 923,834 912,835 896,829 880,830 863,838 852,852 845,854 842,859 1139,859Z"],
 Extras:()=>[Role.Beauty,Role.Holmes,Role.DaoFeng,Role.LiuJie,Role.Chief,Role.Killer,Role.Tuxedo,Role.XiaoMaGe],
 RoleTints:()=>["#A8463F","#3F8FA8","#7A5C3A","#C9A227","#8E7CC3","#C2577A","#7FA6A0","#5B6F8C","#8B1E2D","#4A4E69","#B5762A","#5E7F9B","#B0406A","#A67C37","#6A4C93","#7B4B3A","#3E8E5A","#7D1D3F","#4F9D9D","#C49A2C","#5C9E8B","#4B6584","#A9713C","#B565A7","#6C7A89"]});
class GamePage_Sprite{
 E=null;
 parent=null;
 s=new ScaleTransform();
 r=new RotateTransform();
 t=new TranslateTransform();
 w=0;
 h=0;
 want=new Point(0,0);
 inside=false;
 Inside(){
this.inside=true;
this.Place();
return this;
}
 get Pos(){
return new Point(this.t.X,this.t.Y);
}
 At(p){
this.want=p;
this.Place();
}
 Scale(k){
this.s.ScaleX=this.s.ScaleY=k;
this.Place();
}
 ScaleX(x,y){
this.s.ScaleX=x;
this.s.ScaleY=y;
this.Place();
}
 Place(){
let k=Math.max(this.s.ScaleX,this.s.ScaleY),a=this.w*k/2+6,b=this.h*k/2+6;
this.t.X=!this.inside||a>GamePage.TW/2?this.want.X:Math.max(a,Math.min(GamePage.TW-a,this.want.X));
this.t.Y=!this.inside||b>430?this.want.Y:Math.max(b,Math.min(860-b,this.want.Y));
}
 Rot(a){
this.r.Angle=a;
}
 Fade(o){
this.E.Opacity=o;
}
 Kill(){
this.parent.Children.Remove(this.E);
}
 constructor(parent,e,p,scale){this.E=e;
this.parent=parent;
e.Measure(new Size(2000,2000));
this.w=e.DesiredSize.Width;
this.h=e.DesiredSize.Height;
Canvas.SetLeft(e,-(this.w)/2);
Canvas.SetTop(e,-(this.h)/2);
e.RenderTransformOrigin=new Point(0.5,0.5);
e.RenderTransform=$init(new TransformGroup(),$o1=>{{let $p2=$o1.Children;$p2.Add(this.s);$p2.Add(this.r);$p2.Add(this.t);}});
this.At(p);
this.Scale(scale);
parent.Children.Add(e);}
}
class UiExt{
 static Background(e){
let p=$as(e,Panel);
if(p!=null&&p.Background==null){p.Background=Brushes.Transparent;}
}
}
class HelpPage extends Canvas{
 body=new Canvas();
 tabs=new Canvas();
 tab=0;
 now=Func.Lock;
 Fill(){
this.tabs.Children.Clear();
this.body.Children.Clear();
for(let i=0;i<HelpPage.Tabs.length;i++){
let k=i;
Theme.At(Theme.Button(HelpPage.Tabs[i],(()=>{
this.tab=k;
this.Fill();
}),k===this.tab?Theme.BrassDark:Theme.PanelHi,17,117,44),i*125,0,this.tabs);
}
switch(this.tab){
case 0:
this.Turn();
break;
case 1:
this.Pass();
break;
case 2:
this.Wins();
break;
case 3:
this.Cards();
break;
case 4:
this.Chain();
break;
case 5:
this.People();
break;
case 6:
this.Modes();
break;
default:
this.Ask();
break;
}
}
 static Box(w,h,line=null){
return $init(new Border(),$o1=>{$o1.Width=w;$o1.Height=h;$o1.Background=Theme.Panel;$o1.BorderBrush=(line??Theme.Line);$o1.BorderThickness=new Thickness(1.5);$o1.CornerRadius=new CornerRadius(10);});
}
 static Words(s,size,w,c=null,bold=false){
let t=Theme.Text(s,size,(c??Theme.Paper),bold);
t.Width=w;
t.TextWrapping=TextWrapping.Wrap;
t.LineHeight=size*1.5;
return t;
}
 static Chip(s,bg,size=15){
return $init(new Border(),$o1=>{$o1.Child=Theme.Plain(s,size,Theme.Paper,true);$o1.Background=bg;$o1.CornerRadius=new CornerRadius(5);$o1.Padding=new Thickness(9,2,9,3);});
}
 static Of(f,c=2,t=0){
return $init(new Card(),$o1=>{$o1.Func=f;$o1.Color=c;$o1.Trans=t;$o1.ProbeFaction=Faction.Lurker;$o1.ProbeEffect=ProbeEffect.Discard;$o1.ProbeText="我是一個好人";});
}
 Head(s,x,y){
Theme.At(Theme.Text(s,24,Theme.Brass,true),x,y,this.body);
}
 Points(x,y,w,size,lines){
for(let s of $it(lines)){
let dot=Theme.Text("•",size,Theme.Brass,true);
Theme.At(dot,x,y,this.body);
let q=HelpPage.Words(s,size,w-20);
q.Measure(new Size(w-20,2000));
let h=q.DesiredSize.Height;
Theme.At(q,x+20,y,this.body);
y+=h+10;
}
return y;
}
 Note(x,y,w,h,title,text,c=null,size=16.5){
Theme.At(HelpPage.Box(w,h,c),x,y,this.body);
Theme.At(Theme.Text(title,20,(c??Theme.Paper),true),x+18,y+14,this.body);
Theme.At(HelpPage.Words(text,size,w-36,Theme.Dim),x+18,y+48,this.body);
}
 Turn(){
this.Head("一回合怎麼進行",0,0);
let steps=[["抽牌","回合開始抽 2 張牌。"],["出牌","想出幾張功能卡都可以，也可以發動角色技能。"],["傳出情報","一定要從手牌傳出 1 張當作情報。"],["結束回合","傳完還能繼續出牌，之後輪到右手邊的玩家。"]];
for(let i=0;i<4;i++){
let x=i*344;
Theme.At(HelpPage.Box(322,160),x,42,this.body);
Theme.At($init(new Ellipse(),$o1=>{$o1.Width=42;$o1.Height=42;$o1.Fill=Theme.BrassDark;}),x+16,58,this.body);
Theme.At(Theme.Center(Theme.Text($T.Int32_ToString((i+1)),24,Theme.Paper,true),42),x+16,61,this.body);
Theme.At(Theme.Text(steps[i][0],25,Theme.Paper,true),x+72,60,this.body);
Theme.At(HelpPage.Words(steps[i][1],18,288,Theme.Dim),x+18,116,this.body);
if(i<3){Theme.At(Theme.Text("›",34,Theme.Brass,true),x+326,92,this.body);}
}
Theme.At(HelpPage.Box(666,350),0,240,this.body);
this.Head("開局",22,256);
this.Points(22,304,620,20,["系統分配身份，只有自己知道。","從發到的角色牌中選 1 張，不滿意可以全部重骰一次。","每人抽 3 張起始手牌；看過之後可以整手換掉一次。","隨機決定由誰先開始，之後逆時針輪流。"]);
Theme.At(HelpPage.Box(688,350),688,240,this.body);
this.Head("要注意的事",710,256);
this.Points(710,304,640,20,["每張牌都有兩種用途：當功能卡打出，或當情報傳出。傳出去時看的是顏色，不會發動牌上的效果（公開文件例外）。","每回合一定要傳出 1 張情報。傳之前把手牌用光、沒有牌可傳，就直接輸掉，所以至少要留 1 張。","傳出情報之後還可以繼續出牌或發動技能。手牌用光時，回合自動結束。","手牌沒有張數上限。"]);
}
 Pass(){
let ways=[Trans.Cipher,Trans.Text,Trans.Direct];
let say=["牌面朝下，從右手邊開始一個一個傳。每個人都可以收或不收，收下的人才知道內容。","牌面朝上，從右手邊開始一個一個傳。大家都看得到內容，每個人都可以收或不收。","牌面朝下，直接給指定的一個人。他可以收或不收。不能指定自己。"];
for(let i=0;i<3;i++){
let x=i*458;
Theme.At(HelpPage.Box(436,262),x,0,this.body);
Theme.At(HelpPage.Chip(Names.Of$2(ways[i]),Theme.BrassDark,21),x+18,18,this.body);
Theme.At(HelpPage.Words(say[i],17.5,400),x+18,68,this.body);
let g=$init(new Canvas(),$o1=>{$o1.Width=400;$o1.Height=70;});
Theme.At(g,x+18,174,this.body);
let who=ways[i]===Trans.Direct?[20,330]:[20,124,228,332];
for(let k=0;k<who.length;k++){
Theme.At(CardArt.Avatar(GamePage.SeatTint(k),46),who[k],12,g);
if(k>0){HelpPage.Arrow(g,who[k-1]+52,35,who[k]-6,35,Theme.Brass);}
}
Theme.At(ways[i]===Trans.Text?CardArt.Front(HelpPage.Of(Func.Burn,CardColor.Red,Trans.Text),30):CardArt.Back(30),who[0]+(ways[i]===Trans.Direct?145:62),14,g);
}
Theme.At(HelpPage.Box(666,330),0,286,this.body);
this.Head("沒有人收怎麼辦",22,302);
this.Points(22,350,620,20,["密電、文本：傳完一圈都沒人收，情報回到傳出的人面前，他一定要自己收下。","直達：對方不收，情報就退回傳出的人，同樣一定要自己收下。","所以傳出黑色情報有風險，可能會回到自己身上。"]);
Theme.At(HelpPage.Box(688,330),688,286,this.body);
this.Head("一定要收、不能收",710,302);
this.Points(710,350,640,20,["被【鎖定】的人：這回合情報傳到他面前，一定要收。","被【調虎離山】的人：這次傳遞不能收，情報直接跳過他。","兩個同時中，以鎖定為準。","【截獲】會讓情報改傳到截獲的人面前，他可以不收，情報就回到原本的路線。","【轉移】會把情報推給另一個人，他一定要收。"]);
}
 Wins(){
let win=[({F:Faction.Lurker,A:"面前集滿 3 張紅色情報",B:"同陣營的人一起獲勝，已經出局的隊友也算。"}),({F:Faction.Bureau,A:"面前集滿 3 張藍色情報",B:"同陣營的人一起獲勝，已經出局的隊友也算。"}),({F:Faction.Bystander,A:"完成角色牌上的機密任務",B:"沒有隊友，只有自己獲勝。每個角色的任務都不同，可以在角色圖鑑查。"})];
for(let i=0;i<3;i++){
let x=i*458;
Theme.At(HelpPage.Box(436,222),x,0,this.body);
Theme.At(CardArt.Identity(win[i].F,122),x+18,20,this.body);
Theme.At(Theme.Text(Names.Of$3(win[i].F),27,Theme.Paper,true),x+160,20,this.body);
Theme.At(HelpPage.Words(win[i].A,18,260,Theme.Brass,true),x+160,62,this.body);
Theme.At(HelpPage.Words(win[i].B,16.5,260,Theme.Dim),x+160,96,this.body);
}
Theme.At(HelpPage.Box(666,400),0,244,this.body);
this.Head("其他獲勝方式",22,260);
let y=this.Points(22,308,620,20,["殲滅敵方：活著的人全部屬於同一個陣營（至少 2 人），該陣營立即獲勝。還有醬油活著就不算。","最後倖存：其他人都出局，只剩自己活著，立即獲勝。"]);
Theme.At(Theme.Text("同時達成的時候",20,Theme.Brass,true),22,y+10,this.body);
this.Points(22,y+46,620,20,["達成條件就立刻結束，不需要宣告。","同時達成時，輪到回合的玩家優先，再依座位順序。","幾位醬油同時完成任務，會一起獲勝。"]);
Theme.At(HelpPage.Box(688,400,Theme.Bad),688,244,this.body);
Theme.At(Theme.Text("死亡與輸掉",24,Theme.Bad,true),710,260,this.body);
this.Points(710,308,640,20,["面前有第 3 張黑色情報就死亡出局，並公開身份。","第 3 張黑色到手當下就死，來不及用【燒毀】，要提早燒。","如果同一張牌剛好也讓他達成勝利條件，算獲勝，不算死亡。","輪到自己卻沒有牌可以當情報傳出，會直接輸掉，這種情況不公開身份。","有些角色的技能會在有人死亡時發動，也有角色的任務和死亡有關。","換陣營（5 人、7 人標準，房主可以關閉）：第一位潛伏或軍情的人死亡時，醬油可以加入他的陣營。加入後不能再靠機密任務獲勝，而且大家都會知道。"]);
}
 Chain(){
Theme.At(HelpPage.Box(1376,340),0,0,this.body);
this.Head("後出的牌先生效",22,16);
Theme.At(HelpPage.Words("有人出牌時，其他人都可以用牌回應，回應也可以再被回應。全部的人都不再出牌後，從最後打出的那張開始，一張一張往回結算。",18,760),22,60,this.body);
let show=[({F:Func.Lock,C:CardColor.Red,W:"電腦1 鎖定你",T:"第 3 個結算：生效"}),({F:Func.Expose,C:CardColor.Blue,W:"你識破鎖定",T:"第 2 個結算：已經無效"}),({F:Func.Expose,C:CardColor.Black,W:"電腦2 識破你的識破",T:"第 1 個結算：生效"})];
for(let i=0;i<3;i++){
let x=830+i*180;
Theme.At(CardArt.Front(HelpPage.Of(show[i].F,show[i].C,i===0?Trans.Cipher:Trans.Direct),104),x+24,52,this.body);
Theme.At(Theme.Center(Theme.Text("第 "+(i+1)+" 張",16,Theme.Brass,true),152),x,24,this.body);
Theme.At(Theme.Center(Theme.Text(show[i].W,15.5,Theme.Paper,true),176),x-12,216,this.body);
Theme.At(Theme.Center(Theme.Text(show[i].T,14.5,i===1?Theme.Bad:Theme.Good,true),176),x-12,240,this.body);
if(i===1){HelpPage.Cross(this.body,x+76,130,34);}
}
HelpPage.Arrow(this.body,1300,288,860,288,Theme.Brass);
Theme.At(Theme.Text("結算方向",15,Theme.Brass,true),1046,296,this.body);
this.Points(22,136,760,20,["牌桌上會標示每張牌是第幾張打出的，最後一張標著「先生效」。","例子：識破最後打出，所以先生效，把中間那張識破取消；鎖定沒有被擋下，仍然成功。"]);
Theme.At(HelpPage.Box(666,270),0,362,this.body);
this.Head("好幾個人都想回應",22,378);
this.Points(22,426,620,20,["大家同時決定要不要出牌，一次只會打出一張。","同時有人要出牌時，從上一位出牌者的右手邊開始算，先輪到的人先出。","連線時，每次回應的時間由房主設定，時間到當作不回應。"]);
Theme.At(HelpPage.Box(688,270),688,362,this.body);
this.Head("功能卡和角色技能",710,378);
this.Points(710,426,640,20,["角色技能的優先權比功能卡高，不能用【識破】擋下。","例外：預謀、換日是把手牌當鎖定用，可以識破；鋼鐵特工K的「警覺」連聲東擊西這類技能也能擋。","截上截視為截獲，可以決定收不收；別人再打出的【截獲】搶不走。"]);
}
 People(){
Theme.At(HelpPage.Box(666,352),0,0,this.body);
this.Head("身份",22,16);
this.Points(22,64,620,20,["身份決定你怎麼贏：潛伏、軍情，或醬油。","身份全程保密，直到死亡或發動某些技能才會公開。","可以從別人收了什麼、拒絕什麼、把牌傳給誰來推測。","有人集滿 3 張紅色卻沒有獲勝，他就一定不是潛伏；藍色同理。","可以點「標記身份」或寫註記，只有自己看得到。"]);
Theme.At(HelpPage.Box(688,352),688,0,this.body);
this.Head("角色",710,16);
Theme.At(CardArt.RoleCard(Role.Viper,118),710,62,this.body);
Theme.At(CardArt.RoleCard(Role.LaoGui,118),842,62,this.body);
Theme.At(Theme.Center(Theme.Text("公開角色",15,Theme.Brass,true),118),710,244,this.body);
Theme.At(Theme.Center(Theme.Text("潛伏角色",15,Theme.Brass,true),118),842,244,this.body);
this.Points(982,64,372,17.5,["角色和身份無關，任何身份都可能拿到任何角色。","公開角色：一開始就讓大家看到。","潛伏角色：一開始蓋著，發動「翻開此角色」的技能時才亮出來。蓋著時其他技能不能用。","男性、女性會影響部分技能；蓋著時視為沒有性別。"]);
Theme.At(HelpPage.Box(1376,336),0,374,this.body);
this.Head("技能名稱的顏色",22,390);
let col=[({C:GamePage.ActiveText,N:"藍色",T:"回應式：自己決定何時發動，別人可以回應。"}),({C:GamePage.AutoText,N:"紅色",T:"自動式：條件符合就觸發，不用等別人回應。"}),({C:GamePage.LimitText,N:"黃色",T:"限定：整局只能用一次。"}),({C:Theme.B("#8A939B"),N:"暗灰色",T:"已經發動過，目前不能再用。"}),({C:Theme.B("#8A939B"),N:"暗灰色加刪除線",T:"這一局都不能再發動。"})];
for(let i=0;i<5;i++){
let x=22+i*268;
Theme.At($init(new Border(),$o1=>{$o1.Width=256;$o1.Height=116;$o1.Background=Theme.Ink;$o1.CornerRadius=new CornerRadius(8);}),x,438,this.body);
Theme.At(Theme.Text(col[i].N,21,col[i].C,true),x+16,450,this.body);
Theme.At(HelpPage.Words(col[i].T,16.5,228,Theme.Dim),x+16,486,this.body);
}
this.Points(22,578,1320,20,["滑鼠移到角色牌上可以看技能；25 位角色的技能、任務和你的戰績都在「角色圖鑑」。","醬油才有機密任務。有陣營的人拿到同一張角色牌，只看技能、不看任務。"]);
}
 Modes(){
Theme.At(HelpPage.Box(1376,196),0,0,this.body);
this.Head("人數與身份",22,14);
for(let i=0;i<Variant.All.length;i++){
let v=Variant.All[i];
let x=22+i%5*268,y=56+Math.trunc(i/5)*64;
Theme.At(Theme.Text(v.Name,18,Theme.Paper,true),x,y,this.body);
let q=x+96;
for(let k of $it([({N:v.Lurker,F:Faction.Lurker,S:"潛"}),({N:v.Bureau,F:Faction.Bureau,S:"軍"}),({N:v.Bystander,F:Faction.Bystander,S:"醬"})])){if(k.N>0){
Theme.At(HelpPage.Chip($s(k.S)+" "+k.N,Theme.Of$2(k.F),14.5),q,y,this.body);
q+=52;
}}
}
let n=[["簡易","沒有醬油，可以選擇要不要使用角色牌與技能。適合第一次玩。"],["混色牌模式","加入紅黑、藍黑的牌，同時算兩種顏色：既能幫忙湊滿 3 張，也算 1 張黑色情報。"],["專長補給","技能需要特定功能卡的角色，保證抽得到那種牌。開局 3 張一定有 1 張，之後每兩次回合抽牌至少進 1 張。"],["時間（連線）","出牌時間是每回合合計，用完後剩下的動作由電腦完成。回應時間是每次回應別人的時間。兩個都可以選無限制。"],["全玩家自選（連線）","房主可以開放每個人秘密選擇想要的陣營或角色。太多人選同一個時抽籤決定。"],["斷線（連線）","有人斷線時全場暫停並等他回來，房主可以讓電腦暫時接手。用同樣的名字重新加入就能回到座位。"]];
for(let i=0;i<6;i++){this.Note(i%3*458,218+Math.trunc(i/3)*184,436+(i%3===2?24:0),166,n[i][0],n[i][1]);}
Theme.At(HelpPage.Box(1376,124),0,588,this.body);
this.Head("電腦難度",22,600);
let lv=["簡單","直來直往，常常忘記用技能。","普通","會推測身份、和隊友配合。","困難","會記牌、記仇，也會偽裝陣營。","瘋狂","和困難一樣聰明，但非常積極殺人。"];
for(let i=0;i<4;i++){
Theme.At(Theme.Text(lv[i*2],19,Theme.Paper,true),22+i*336,640,this.body);
Theme.At(Theme.Text(lv[i*2+1],16,Theme.Dim),22+i*336,670,this.body);
}
}
 Ask(){
let q=["第 3 張紅色和第 3 張黑色是同一張混色牌，算贏還是死？","算贏。勝利優先於死亡。","被鎖定了，還能用什麼牌？","可以用識破擋掉鎖定、用調包換掉內容。但不能轉移，情報傳到面前就要收。","截獲之後一定要收嗎？","不一定。不收的話，情報會回到原本的路線繼續傳。","破譯看完內容，一定要收嗎？","不用，看完還是可以拒收。猜中顏色可以公開並抽 1 張牌；不公開就不能抽。","燒毀可以燒紅色或藍色情報嗎？","不行，只能燒黑色。混色牌也算黑色，可以燒。","識破可以擋角色技能嗎？","不行，識破只能擋功能卡。預謀、換日是把手牌當鎖定用，所以可以識破。","真偽莫辨算傳出情報嗎？","不算，這回合還是要再傳 1 張，記得留一張手牌。","用真偽莫辨或博弈害死人，算誰殺的？","算使用的人親手殺死，會影響和殺人有關的任務。","試探的結果可以說謊嗎？","一般角色不行，系統會照身份執行。只有老鬼翻開後可以用「城府」隱瞞。","為什麼明明達成條件，卻是蝮蛇贏？","醬油蝮蛇活著，而且整局沒有人死亡時，他會奪走勝利、獨自獲勝。"];
for(let i=0;i<Math.trunc(q.length/2);i++){
let x=i%2*694,y=Math.trunc(i/2)*143;
Theme.At(HelpPage.Box(682,131),x,y,this.body);
Theme.At(HelpPage.Words(q[i*2],18.5,646,Theme.Brass,true),x+18,y+14,this.body);
Theme.At(HelpPage.Words(q[i*2+1],17,646),x+18,y+52,this.body);
}
}
 Cards(){
let gx=[0,0,300,0,300],gy=[0,248,248,496,496];
for(let g=0;g<HelpPage.Groups.length;g++){
Theme.At(Theme.Text(HelpPage.Groups[g],18,Theme.Brass,true),gx[g],gy[g],this.body);
for(let i=0;i<HelpPage.Order[g].length;i++){
let f=HelpPage.Order[g][i];
let c=$init(new Canvas(),$o1=>{$o1.Width=96;$o1.Height=142;$o1.Background=Brushes.Transparent;$o1.Cursor=Cursors.Hand;$o1.Opacity=f===this.now?1:0.82;});
if(f===this.now){Theme.At($init(new Border(),$o1=>{$o1.Width=96;$o1.Height=140;$o1.Background=Theme.Brass;$o1.CornerRadius=new CornerRadius(8);}),(-4),(-4),c);}
Theme.At(CardArt.Front(HelpPage.Of(f,HelpPage.Look(f),HelpPage.Way(f)),88),0,0,c);
$ev(c,"MouseLeftButtonUp",((s,e)=>{
Sound.Play("按鈕");
this.now=f;
this.Fill();
}));
Theme.At(c,gx[g]+4+i*99,gy[g]+36,this.body);
}
}
Theme.At(Theme.Text("點一張牌看說明",16,Theme.Dim),0,712,this.body);
this.Detail();
}
 static Look(f){
return f===Func.Lock||f===Func.Decode||f===Func.Chaos||f===Func.Doc?CardColor.Blue:f===Func.Probe||f===Func.Lure||f===Func.Transfer?CardColor.Red:CardColor.Black;
}
 static Way(f){
return f===Func.Swap||f===Func.Chaos||f===Func.Doc?Trans.Text:f===Func.Lock||f===Func.Lure||f===Func.Decode||f===Func.Probe||f===Func.Reinforce?Trans.Cipher:Trans.Direct;
}
 Detail(){
let d=new Canvas();
Theme.At(d,624,0,this.body);
let n=HelpPage.Get(this.now);
d.Children.Add(HelpPage.Box(736,736));
Theme.At(CardArt.Front(HelpPage.Of(this.now,HelpPage.Look(this.now),HelpPage.Way(this.now)),176),22,22,d);
let p=$init(new StackPanel(),$o1=>{$o1.Width=500;});
Theme.At(p,216,18,d);
let head=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;});
p.Children.Add(head);
head.Children.Add(Theme.Text(Names.Of$4(this.now),34,Theme.Paper,true));
let chip=HelpPage.Chip(n.When,Theme.BrassDark);
chip.VerticalAlignment=VerticalAlignment.Center;
chip.Margin=new Thickness(14,6,0,0);
head.Children.Add(chip);
let ef=HelpPage.Words(n.Effect,20,500,null,true);
ef.Margin=new Thickness(0,8,0,8);
p.Children.Add(ef);
for(let s of $it(n.Notes)){
let row=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;$o1.Margin=new Thickness(0,0,0,5);});
let dot=Theme.Text("•",17,Theme.Brass,true);
dot.Width=18;
row.Children.Add(dot);
row.Children.Add(HelpPage.Words(s,16.5,480,Theme.Dim));
p.Children.Add(row);
}
Theme.At($init(new Border(),$o1=>{$o1.Width=692;$o1.Height=1.5;$o1.Background=Theme.Line;}),22,306,d);
Theme.At(Theme.Text("情境範例",21,Theme.Brass,true),22,318,d);
Theme.At(Theme.Text(n.Title,18,Theme.Paper),124,321,d);
for(let i=0;i<n.Shots.length;i++){
let x=22+i*234;
let g=$init(new Canvas(),$o1=>{$o1.Width=224;$o1.Height=226;});
Theme.At($init(new Border(),$o1=>{$o1.Width=224;$o1.Height=226;$o1.Background=Theme.Ink;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1);$o1.CornerRadius=new CornerRadius(8);}),x,360,d);
Theme.At(g,x,360,d);
n.Shots[i].Draw(g);
Theme.At($init(new Ellipse(),$o1=>{$o1.Width=28;$o1.Height=28;$o1.Fill=Theme.BrassDark;}),x+2,597,d);
Theme.At(Theme.Center(Theme.Text($T.Int32_ToString((i+1)),17,Theme.Paper,true),28),x+2,598,d);
Theme.At(HelpPage.Words(n.Shots[i].Text,16.5,184),x+38,596,d);
}
}
 static Who(g,p,name,tint){
Theme.At(CardArt.Avatar(GamePage.SeatTint(tint),46),p.X-23,p.Y-30,g);
Theme.At(Theme.Center(Theme.Text(name,13.5,Theme.Paper,true),80),p.X-40,p.Y+16,g);
}
 static Table(g){
HelpPage.Who(g,HelpPage.You,"你",0);
HelpPage.Who(g,HelpPage.Left,"電腦1",1);
HelpPage.Who(g,HelpPage.Right,"電腦2",2);
}
 static Put(g,card,x,y,tilt=0){
card.RenderTransformOrigin=new Point(0.5,0.5);
card.RenderTransform=new RotateTransform(tilt);
Theme.At(card,x,y,g);
}
 static Tag(g,s,x,y,bg){
let t=HelpPage.Chip(s,bg,13.5);
t.Measure(new Size(300,60));
Theme.At(t,x-t.DesiredSize.Width/2,y,g);
}
 static Arrow(g,x1,y1,x2,y2,c){
g.Children.Add($init(new Line(),$o1=>{$o1.X1=x1;$o1.Y1=y1;$o1.X2=x2;$o1.Y2=y2;$o1.Stroke=c;$o1.StrokeThickness=3;$o1.StrokeStartLineCap=PenLineCap.Round;$o1.StrokeEndLineCap=PenLineCap.Round;}));
let a=Math.atan2(y2-y1,x2-x1);
for(let s of $it([2.6,(-2.6)])){g.Children.Add($init(new Line(),$o1=>{$o1.X1=x2;$o1.Y1=y2;$o1.X2=x2+Math.cos(a+s)*11;$o1.Y2=y2+Math.sin(a+s)*11;$o1.Stroke=c;$o1.StrokeThickness=3;$o1.StrokeStartLineCap=PenLineCap.Round;$o1.StrokeEndLineCap=PenLineCap.Round;}));}
}
 static Cross(g,x,y,r){
for(let s of $it([(-1),1])){g.Children.Add($init(new Line(),$o1=>{$o1.X1=x-r;$o1.Y1=y-r*s;$o1.X2=x+r;$o1.Y2=y+r*s;$o1.Stroke=Theme.Bad;$o1.StrokeThickness=6;$o1.StrokeStartLineCap=PenLineCap.Round;$o1.StrokeEndLineCap=PenLineCap.Round;}));}
}
 static Get(f){
let up=((k,c,t,w)=>CardArt.Front(HelpPage.Of(k,c,t),w));
switch(f){
case Func.Lock:
return $init(new HelpPage_Info(),$o1=>{$o1.When="出牌階段、傳遞途中";$o1.Effect="指定一個人，這回合情報傳到他面前時一定要收。";$o1.Notes=["只能在自己的回合使用（柒佰除外），傳遞途中也能出。","被鎖定的人不能再用【轉移】。","同時被鎖定和【調虎離山】時，以鎖定為準。"];$o1.Title="想把黑色情報塞給對手";$o1.Shots=[new HelpPage_Shot("你對電腦2 使用鎖定。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Lock,CardColor.Blue,Trans.Cipher,46),66,74,(-6));
HelpPage.Arrow(g,120,100,156,74,Theme.Brass);
HelpPage.Tag(g,"鎖定",182,6,Theme.BrassDark);
})),new HelpPage_Shot("你把黑色情報用直達傳給他，他不能拒收。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,CardArt.Back(42),76,82);
HelpPage.Arrow(g,124,100,156,74,Theme.Brass);
HelpPage.Tag(g,"鎖定",182,6,Theme.BrassDark);
HelpPage.Tag(g,"不能拒收",178,108,Theme.Bad);
})),new HelpPage_Shot("電腦2 收下，面前多了 1 張黑色情報。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Burn,CardColor.Black,Trans.Direct,46),104,76,4);
HelpPage.Tag(g,"▲ 黑 +1",182,6,Theme.Black);
}))];});
case Func.Swap:
return $init(new HelpPage_Info(),$o1=>{$o1.When="情報傳遞途中";$o1.Effect="用這張調包換掉傳遞中的情報，原本的情報進棄牌堆。";$o1.Notes=["換上去的調包牌面朝上，大家都看得到顏色。","傳遞方式和路線都不變，收不收仍由對方決定。","情報繞回傳出的人面前時也能用。"];$o1.Title="對手差 1 張紅色就要贏了";$o1.Shots=[new HelpPage_Shot("紅色情報正傳到電腦2 面前，他收下就獲勝。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Probe,CardColor.Red,Trans.Text,46),89,30);
HelpPage.Arrow(g,140,62,156,62,Theme.Brass);
HelpPage.Tag(g,"● 紅 2",182,6,Theme.Red);
})),new HelpPage_Shot("你打出黑色的調包，紅色情報進棄牌堆。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Probe,CardColor.Red,Trans.Text,40),34,104,(-14));
HelpPage.Cross(g,54,134,15);
HelpPage.Put(g,up(Func.Swap,CardColor.Black,Trans.Text,46),89,50);
HelpPage.Arrow(g,112,152,112,126,Theme.Brass);
HelpPage.Tag(g,"● 紅 2",182,6,Theme.Red);
})),new HelpPage_Shot("電腦2 面前變成黑色情報，他贏不了，也不想收。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Swap,CardColor.Black,Trans.Text,46),89,30);
HelpPage.Tag(g,"● 紅 2",182,6,Theme.Red);
HelpPage.Tag(g,"不接收",180,104,Theme.PanelHi);
}))];});
case Func.Expose:
return $init(new HelpPage_Info(),$o1=>{$o1.When="有人使用功能卡時";$o1.Effect="讓一張正在使用的功能卡無效。";$o1.Notes=["識破也可以再被識破。","擋不了角色技能；但預謀、換日打出的鎖定可以擋。","大家輪流疊牌回應，最後打出的牌最先生效。"];$o1.Title="識破，又被別人識破";$o1.Shots=[new HelpPage_Shot("電腦1 對你使用鎖定。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Lock,CardColor.Red,Trans.Cipher,46),89,58);
HelpPage.Tag(g,"第 1 張",112,38,Theme.PanelHi);
HelpPage.Arrow(g,112,130,112,150,Theme.Brass);
})),new HelpPage_Shot("你用識破回應，電腦2 再識破你的識破。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Lock,CardColor.Red,Trans.Cipher,38),42,84);
HelpPage.Put(g,up(Func.Expose,CardColor.Blue,Trans.Direct,38),93,76);
HelpPage.Put(g,up(Func.Expose,CardColor.Black,Trans.Direct,38),144,84);
HelpPage.Tag(g,"先生效",166,146,Theme.BrassDark);
})),new HelpPage_Shot("你的識破無效，所以鎖定仍然成功。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Lock,CardColor.Red,Trans.Cipher,42),60,82);
HelpPage.Put(g,up(Func.Expose,CardColor.Blue,Trans.Direct,42),122,82);
HelpPage.Cross(g,143,114,16);
HelpPage.Tag(g,"你被鎖定",176,182,Theme.BrassDark);
}))];});
case Func.Probe:
return $init(new HelpPage_Info(),$o1=>{$o1.When="自己的出牌階段";$o1.Effect="蓋著交給一個人，只有他看得到內容，並照自己的身份執行。";$o1.Notes=["牌上寫著一種身份：猜中就照牌上抽牌或棄牌，沒中就要說出指定台詞。","你會從他的反應知道他是不是那個身份。","用完就移出這局遊戲。"];$o1.Title="找出誰是潛伏";$o1.Shots=[new HelpPage_Shot("你把試探蓋著交給電腦2，牌上猜的是潛伏。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,CardArt.Back(42),70,78,(-6));
HelpPage.Arrow(g,120,98,156,74,Theme.Brass);
})),new HelpPage_Shot("只有電腦2 看得到內容。猜中的話要棄 1 張牌。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Probe,CardColor.Red,Trans.Cipher,48),88,66,0);
HelpPage.Tag(g,"猜中：棄 1 張",168,134,Theme.BrassDark);
})),new HelpPage_Shot("他真的棄了 1 張牌，你就知道他是潛伏。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Decode,CardColor.Blue,Trans.Cipher,40),90,80,10);
HelpPage.Tag(g,"潛伏",180,6,Theme.Red);
HelpPage.Tag(g,"棄牌",160,104,Theme.PanelHi);
}))];});
case Func.Chaos:
return $init(new HelpPage_Info(),$o1=>{$o1.When="自己的出牌階段";$o1.Effect="翻出和存活人數一樣多的牌，每人隨機拿 1 張當情報。";$o1.Notes=["從自己開始依序分配，途中有人獲勝就立刻結束。","因此死亡的人，算你親手殺死的。","這不算傳出情報，這回合還是要再傳 1 張。"];$o1.Title="混亂中碰運氣";$o1.Shots=[new HelpPage_Shot("場上還有 3 個人，你使用真偽莫辨。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Chaos,CardColor.Blue,Trans.Text,50),87,66,0);
})),new HelpPage_Shot("從牌庫頂翻出 3 張牌，大家都看得到。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Lock,CardColor.Red,Trans.Cipher,38),44,98,0);
HelpPage.Put(g,up(Func.Burn,CardColor.Black,Trans.Direct,38),93,98,0);
HelpPage.Put(g,up(Func.Decode,CardColor.Blue,Trans.Cipher,38),142,98,0);
})),new HelpPage_Shot("每人隨機拿到 1 張，變成自己的情報。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Burn,CardColor.Black,Trans.Direct,34),72,30,0);
HelpPage.Put(g,up(Func.Lock,CardColor.Red,Trans.Cipher,34),118,30,0);
HelpPage.Put(g,up(Func.Decode,CardColor.Blue,Trans.Cipher,34),142,152,0);
}))];});
case Func.Gamble:
return $init(new HelpPage_Info(),$o1=>{$o1.When="自己的出牌階段";$o1.Effect="把牌庫頂的 1 張牌直接變成某個人的情報。";$o1.Notes=["可以指定任何人，包括自己。翻開前沒有人知道是什麼顏色。","因此死亡的人，算你親手殺死的。","牌庫空了不能用。"];$o1.Title="對手已經有 2 張黑色情報";$o1.Shots=[new HelpPage_Shot("電腦2 面前有 2 張黑色情報，你對他使用博弈。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Gamble,CardColor.Black,Trans.Direct,46),66,74,(-6));
HelpPage.Arrow(g,120,100,156,74,Theme.Brass);
HelpPage.Tag(g,"▲ 黑 2",182,6,Theme.Black);
})),new HelpPage_Shot("牌庫頂的牌直接成為他的情報，他不能拒絕。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,CardArt.Back(42),70,82,0);
HelpPage.Arrow(g,118,100,156,74,Theme.Brass);
HelpPage.Tag(g,"不能拒絕",176,108,Theme.Bad);
})),new HelpPage_Shot("如果是黑色，他就死亡，而且算你親手殺死。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Lure,CardColor.Black,Trans.Cipher,44),92,74,4);
HelpPage.Tag(g,"▲ 黑 3",182,6,Theme.Black);
HelpPage.Cross(g,182,56,20);
}))];});
case Func.Weigh:
return $init(new HelpPage_Info(),$o1=>{$o1.When="自己的出牌階段";$o1.Effect="棄掉全部手牌，再抽同樣張數。";$o1.Notes=["適合手上都是用不到的牌時重新來過。"];$o1.Title="手上都是用不到的牌";$o1.Shots=[new HelpPage_Shot("你有 3 張不想要的牌，再打出權衡。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Burn,CardColor.Black,Trans.Direct,36),28,100,(-8));
HelpPage.Put(g,up(Func.Lure,CardColor.Black,Trans.Cipher,36),62,97,(-3));
HelpPage.Put(g,up(Func.Gamble,CardColor.Black,Trans.Direct,36),96,97,3);
HelpPage.Put(g,up(Func.Weigh,CardColor.Black,Trans.Direct,44),148,92,8);
})),new HelpPage_Shot("那 3 張牌全部棄掉。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Burn,CardColor.Black,Trans.Direct,36),44,100,(-16));
HelpPage.Put(g,up(Func.Lure,CardColor.Black,Trans.Cipher,36),93,92,4);
HelpPage.Put(g,up(Func.Gamble,CardColor.Black,Trans.Direct,36),142,100,18);
HelpPage.Cross(g,112,120,24);
})),new HelpPage_Shot("重新抽 3 張。用權衡之前記得留意，傳情報還需要 1 張牌。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,CardArt.Back(38),52,86,(-6));
HelpPage.Put(g,CardArt.Back(38),93,80,0);
HelpPage.Put(g,CardArt.Back(38),134,86,6);
HelpPage.Tag(g,"抽 3 張",112,64,Theme.Good);
}))];});
case Func.Reinforce:
return $init(new HelpPage_Info(),$o1=>{$o1.When="自己的出牌階段";$o1.Effect="抽「自己面前的黑色情報數＋1」張牌。";$o1.Notes=["沒有黑色情報抽 1 張，有 2 張黑色情報就抽 3 張。"];$o1.Title="黑色情報越多，抽越多";$o1.Shots=[new HelpPage_Shot("你面前有 2 張黑色情報，情況危險。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Burn,CardColor.Black,Trans.Direct,38),70,86,(-4));
HelpPage.Put(g,up(Func.Lure,CardColor.Black,Trans.Cipher,38),116,86,4);
HelpPage.Tag(g,"▲ 黑 2",176,178,Theme.Black);
})),new HelpPage_Shot("在自己的出牌階段使用增援。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Reinforce,CardColor.Black,Trans.Cipher,54),85,64,0);
HelpPage.Tag(g,"▲ 黑 2",176,178,Theme.Black);
})),new HelpPage_Shot("抽 2＋1＝3 張牌。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,CardArt.Back(38),52,86,(-6));
HelpPage.Put(g,CardArt.Back(38),93,80,0);
HelpPage.Put(g,CardArt.Back(38),134,86,6);
HelpPage.Tag(g,"抽 3 張",112,64,Theme.Good);
}))];});
case Func.Lure:
return $init(new HelpPage_Info(),$o1=>{$o1.When="情報傳遞途中";$o1.Effect="指定另一個人，這次傳遞他不能接收情報。";$o1.Notes=["自己或別人的回合都能用，但不能指定自己。","對傳出情報的人、被鎖定的人沒有效果。"];$o1.Title="不讓對手收下致勝的情報";$o1.Shots=[new HelpPage_Shot("電腦1 傳出紅色文本，正要傳到電腦2，他只差 1 張紅色。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Decode,CardColor.Red,Trans.Text,44),90,32,0);
HelpPage.Arrow(g,140,62,156,62,Theme.Brass);
HelpPage.Tag(g,"● 紅 2",182,6,Theme.Red);
})),new HelpPage_Shot("你對電腦2 使用調虎離山。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Lure,CardColor.Blue,Trans.Cipher,46),66,82,(-6));
HelpPage.Arrow(g,120,104,156,78,Theme.Brass);
HelpPage.Tag(g,"不能收",182,6,Theme.Bad);
})),new HelpPage_Shot("情報跳過電腦2，繼續傳給下一個人。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Decode,CardColor.Red,Trans.Text,44),90,76,0);
HelpPage.Arrow(g,112,148,112,152,Theme.Brass);
HelpPage.Tag(g,"跳過",182,6,Theme.PanelHi);
}))];});
case Func.Intercept:
return $init(new HelpPage_Info(),$o1=>{$o1.When="別人回合的傳遞途中";$o1.Effect="讓傳遞中的情報改傳到自己面前。";$o1.Notes=["可以看情況不收，情報會回到原本的路線。","多人截獲時，最後打出的先生效。"];$o1.Title="搶下自己需要的情報";$o1.Shots=[new HelpPage_Shot("電腦1 傳出紅色文本，正要經過電腦2。你是潛伏，只差 1 張。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Lock,CardColor.Red,Trans.Text,44),90,32,0);
HelpPage.Arrow(g,140,62,156,62,Theme.Brass);
HelpPage.Tag(g,"● 紅 2",172,180,Theme.Red);
})),new HelpPage_Shot("你打出截獲，情報改傳到你面前。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Intercept,CardColor.Black,Trans.Direct,42),142,98,8);
HelpPage.Put(g,up(Func.Lock,CardColor.Red,Trans.Text,42),84,60,0);
HelpPage.Arrow(g,106,128,106,150,Theme.Brass);
})),new HelpPage_Shot("你收下就集滿 3 張紅色，獲勝。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Lock,CardColor.Red,Trans.Text,48),88,78,0);
HelpPage.Tag(g,"● 紅 3",172,180,Theme.Red);
HelpPage.Tag(g,"獲勝",112,48,Theme.Good);
}))];});
case Func.Decode:
return $init(new HelpPage_Info(),$o1=>{$o1.When="情報在自己面前時";$o1.Effect="先猜顏色，再看這份情報的內容。";$o1.Notes=["猜中可以公開這張情報並抽 1 張牌；不公開就不能抽。","混色牌猜中其中一種顏色就算中。","看完之後還是可以不收。"];$o1.Title="不確定該不該收的密電";$o1.Shots=[new HelpPage_Shot("一張密電傳到你面前，你使用破譯，猜紅色。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,CardArt.Back(44),62,82,0);
HelpPage.Put(g,up(Func.Decode,CardColor.Blue,Trans.Cipher,44),118,82,6);
HelpPage.Tag(g,"猜紅色",112,52,Theme.Red);
})),new HelpPage_Shot("你看到內容真的是紅色，可以公開它，並抽 1 張牌。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Burn,CardColor.Red,Trans.Cipher,48),88,74,0);
HelpPage.Tag(g,"猜中",112,44,Theme.Good);
})),new HelpPage_Shot("知道內容後，再決定要不要收。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Burn,CardColor.Red,Trans.Cipher,44),90,84,0);
HelpPage.Tag(g,"接收",62,104,Theme.BrassDark);
HelpPage.Tag(g,"不接收",166,104,Theme.PanelHi);
}))];});
case Func.Transfer:
return $init(new HelpPage_Info(),$o1=>{$o1.When="情報在自己面前時";$o1.Effect="把情報推給另一個人，他一定要收。";$o1.Notes=["對方不能再轉移出去。","自己被鎖定時不能用。"];$o1.Title="把危險推出去";$o1.Shots=[new HelpPage_Shot("你已經有 2 張黑色情報，又有一張不明的密電傳到你面前。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,CardArt.Back(44),90,82,0);
HelpPage.Tag(g,"▲ 黑 2",172,180,Theme.Black);
})),new HelpPage_Shot("你使用轉移，把情報推給電腦2。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Transfer,CardColor.Red,Trans.Direct,42),38,96,(-8));
HelpPage.Put(g,CardArt.Back(40),92,82,0);
HelpPage.Arrow(g,138,98,160,78,Theme.Brass);
})),new HelpPage_Shot("電腦2 一定要收，也不能再轉移出去。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,CardArt.Back(40),122,92,0);
HelpPage.Tag(g,"一定要收",176,6,Theme.Bad);
}))];});
case Func.Burn:
return $init(new HelpPage_Info(),$o1=>{$o1.When="可以出牌的任何時候";$o1.Effect="燒掉任何一個人面前的 1 張黑色情報。";$o1.Notes=["混色牌也算黑色，可以燒。","第 3 張黑色情報到手時馬上死亡，來不及燒，要提早用。"];$o1.Title="快要死掉時自救";$o1.Shots=[new HelpPage_Shot("你面前有 2 張黑色情報，再 1 張就死亡。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Lure,CardColor.Black,Trans.Cipher,40),66,82,(-4));
HelpPage.Put(g,up(Func.Gamble,CardColor.Black,Trans.Direct,40),116,82,4);
HelpPage.Tag(g,"▲ 黑 2",172,180,Theme.Black);
})),new HelpPage_Shot("趁第 3 張還沒到手，先對自己使用燒毀。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Burn,CardColor.Black,Trans.Direct,52),86,68,0);
HelpPage.Tag(g,"▲ 黑 2",172,180,Theme.Black);
})),new HelpPage_Shot("燒掉其中 1 張，只剩 1 張。也可以用來救隊友。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Lure,CardColor.Black,Trans.Cipher,40),66,82,(-4));
HelpPage.Put(g,up(Func.Gamble,CardColor.Black,Trans.Direct,40),116,82,4);
HelpPage.Cross(g,136,112,18);
HelpPage.Tag(g,"▲ 黑 1",172,180,Theme.Black);
}))];});
default:
return $init(new HelpPage_Info(),$o1=>{$o1.When="只能當情報傳出";$o1.Effect="收下的人依身份決定能不能抽 1 張牌。";$o1.Notes=["紅色：軍情、醬油可以抽。","藍色：潛伏、醬油可以抽。","黑色：潛伏、軍情可以抽。","別人不能回應這個抽牌效果。"];$o1.Title="用來打聽身份";$o1.Shots=[new HelpPage_Shot("你傳出紅色的公開文件，電腦2 收下。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Doc,CardColor.Red,Trans.Text,46),70,76,(-4));
HelpPage.Arrow(g,122,98,156,74,Theme.Brass);
})),new HelpPage_Shot("紅色是軍情、醬油才能抽牌，他抽了 1 張。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Doc,CardColor.Red,Trans.Text,42),62,76,0);
HelpPage.Put(g,CardArt.Back(38),128,82,6);
HelpPage.Tag(g,"抽 1 張",180,6,Theme.Good);
})),new HelpPage_Shot("所以你知道，電腦2 不是潛伏。",((g)=>{
HelpPage.Table(g);
HelpPage.Tag(g,"不是潛伏",112,104,Theme.BrassDark);
}))];});
}
}
 constructor(close,first=0,card=0){super();this.Width=1440;
this.Height=860;
this.Background=Theme.Felt;
this.tab=first;
this.now=card;
let t=Theme.Text("遊戲說明",46,Theme.Paper,true);
t.FontFamily=Theme.Kai;
Theme.At(t,40,24,this);
Theme.At(Theme.Button("關閉",close,null,18,120,44),1280,28,this);
Theme.At(this.tabs,256,28,this);
Theme.At(this.body,40,100,this);
this.Fill();}
}
$lazy(HelpPage,{
 Tabs:()=>["回合流程","傳遞方式","勝利與死亡","功能卡","結算順序","身份與角色","模式與設定","常見問題"],
 Groups:()=>["自己的出牌階段","情報傳遞途中","情報在自己面前時","隨時或回應時","只能當情報"],
 Order:()=>[[Func.Lock,Func.Probe,Func.Chaos,Func.Gamble,Func.Weigh,Func.Reinforce],[Func.Lure,Func.Intercept,Func.Swap],[Func.Decode,Func.Transfer],[Func.Burn,Func.Expose],[Func.Doc]],
 You:()=>new Point(112,186),
 Left:()=>new Point(42,62),
 Right:()=>new Point(182,62),
 Mid:()=>new Point(112,104)});
class HelpPage_Info{
 When=null;
 Effect=null;
 Notes=null;
 Title=null;
 Shots=null;
}
class HelpPage_Shot{
 Text=null;
 Draw=null;
 constructor(text,draw){this.Text=text;
this.Draw=draw;}
}
class LogLine{
 Text=null;
 Ink=null;
 Head=false;
 Lap=false;
 Held=null;
 Known=null;
}
class GameLog{
 Lines=[];
 Players=null;
 RolesOf=null;
 Me=(-1);
 Factions=null;
 Winners=null;
 Joined=null;
 static Marks="";
 static Mark(seat){
return $T.String_Substring("",seat,1);
}
 Learn(w){
if(this.Players==null||this.Players.length!==w.Seats.length){
this.Players=$L.ToList($L.Select(w.Seats,((s)=>s.Name)));
this.RolesOf=$L.ToList($L.Select(w.Seats,((s)=>Role.None)));
}
this.Me=w.Me;
let any=false;
for(let i=0;i<w.Seats.length;i++){if(w.Seats[i].Role!==Role.None&&this.RolesOf[i]!==w.Seats[i].Role){
this.RolesOf[i]=w.Seats[i].Role;
any=true;
}}
return any;
}
 Who(i){
let role=Settings.LogRole&&this.RolesOf[i]!==Role.None;
let r=role?Roles.Get(this.RolesOf[i]).Name:this.Players[i];
return i!==this.Me?r:role?$s(r)+"（你）":"你";
}
 static Keys(s){
return $L.ToArray($L.Where($T.String_Split($T.String_Replace($T.String_ToLower(s),"　"," "),[" "]),((k)=>k.length>0)));
}
 Called(i){
return $T.String_ToLower(($s(this.Players[i])+"|"+$s((this.RolesOf[i]===Role.None?"":Roles.Get(this.RolesOf[i]).Name))+$s((i===this.Me?"|你":""))));
}
 Match(l,key){
let s=$T.String_ToLower(l.Text);
if(this.Players!=null){for(let i=0;i<this.Players.length;i++){s=$T.String_Replace(s,GameLog.Mark(i)," "+$s(this.Called(i))+" ");}}
return $L.All(key,((k)=>$T.String_Contains(s,k)));
}
 Pick(key){
if(key.length===0){return $L.ToList(this.Lines);}
let r=[];
let lap=null;
for(let l of $it(this.Lines)){
if(l.Lap){
lap=l;
if(!this.Match(l,key)){continue;}
}
else {if(!this.Match(l,key)){continue;}}
if(lap!=null){
r.push(lap);
lap=null;
}
if(!l.Lap){r.push(l);}
}
return r;
}
 static Put(t,s,key){
let low=$T.String_ToLower(s);
let at=0;
while(at<s.length){
let best=(-1),len=0;
for(let k of $it(key)){
let i=$T.String_IndexOf(low,k,at);
if(i>=0&&(best<0||i<best||i===best&&k.length>len)){
best=i;
len=k.length;
}
}
if(best<0){break;}
if(best>at){Theme.Add(t,$T.String_Substring(s,at,best-at));}
t.Inlines.Add($init(new Run($T.String_Substring(s,best,len)),$o1=>{$o1.Background=GameLog.Found;$o1.Foreground=GameLog.Bright;}));
at=best+len;
}
if(at<s.length){Theme.Add(t,$T.String_Substring(s,at));}
}
 Row(l,size,key=null){
if(key==null){key=GameLog.NoKey;}
if(l.Lap){
let h=Theme.Plain("━━　"+$s(l.Text)+"　━━",size+1.5,Theme.Paper,true);
h.Margin=new Thickness(0,16,0,0);
h.TextAlignment=TextAlignment.Center;
return h;
}
let t=Theme.Plain("",l.Head?size+0.5:size,l.Ink===Theme.Paper&&!l.Head?Theme.Dim:l.Ink,l.Head);
t.Margin=new Thickness(0,l.Head?10:2,0,1);
let last=0;
for(let i=0;i<l.Text.length;i++){
let k=$T.String_IndexOf("",l.Text[i]);
if(k<0||this.Players==null||k>=this.Players.length){continue;}
if(i>last){GameLog.Put(t,$T.String_Substring(l.Text,last,i-last),key);}
last=i+1;
let f=l.Known==null?Faction.None:l.Known[k];
let r=$init(new Run(this.Who(k)),$o1=>{$o1.Foreground=f!==Faction.None?Theme.Word(f):GameLog.Bright;$o1.FontWeight=FontWeights.Bold;});
let called=this.Called(k);
if($L.Any(key,((x)=>$T.String_Contains(called,x)))){r.Background=GameLog.Found;}
t.Inlines.Add(r);
if(Settings.LogRole&&this.RolesOf[k]!==Role.None){
let same="（"+$s(Roles.Get(this.RolesOf[k]).Name)+"）";
if(last+same.length<=l.Text.length&&$T.String_Substring(l.Text,last,same.length)===same){
last+=same.length;
i=last-1;
}
}
}
if(last<l.Text.length){GameLog.Put(t,$T.String_Substring(l.Text,last),key);}
if(l.Held!=null){for(let c=0;c<3;c++){
t.Inlines.Add($init(new Run("  "+$s(GameLog.HeldNames[c])),$o1=>{$o1.Foreground=GameLog.HeldInks[c];}));
t.Inlines.Add($init(new Run($T.Int32_ToString(l.Held[c])),$o1=>{$o1.Foreground=l.Held[c]>0?GameLog.HeldInks[c]:Theme.Dim;$o1.FontWeight=FontWeights.Bold;}));
}}
return t;
}
}
$lazy(GameLog,{
 Bright:()=>Theme.B("#FFFFFF"),
 HeldNames:()=>["紅","藍","黑"],
 HeldInks:()=>[Theme.B("#FF7B6E"),Theme.B("#6FB1FF"),Theme.B("#C3C9CE")],
 Found:()=>Theme.B("#7A5B16"),
 NoKey:()=>$arr(0,null)});
class HistoryPage extends Canvas{
 g=null;
 list=new StackPanel();
 people=$init(new StackPanel(),$o1=>{$o1.Width=400;});
 choose=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;});
 find=null;
 count=Theme.Text("",16,Theme.Dim);
 quick=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;});
 view=null;
 Fill(){
this.choose.Children.Clear();
this.people.Children.Clear();
this.List();
for(let i=0;i<2;i++){
let role=i===1;
let b=Theme.Button(role?"顯示角色名稱":"顯示玩家名稱",(()=>{
Settings.SetLog(role);
Settings.Save();
this.Fill();
}),Settings.LogRole===role?Theme.BrassDark:Theme.PanelHi,17,150,42);
b.Margin=new Thickness(0,0,8,0);
this.choose.Children.Add(b);
}
if(this.g.Players==null){return;}
let h=Math.min(84,714/this.g.Players.length-8);
let tip=Theme.Text("點一位玩家，只看和他有關的紀錄",15,Theme.Dim);
tip.Margin=new Thickness(2,0,0,6);
this.people.Children.Add(tip);
for(let i=0;i<this.g.Players.length;i++){
let d=$init(new DockPanel(),$o1=>{$o1.LastChildFill=true;});
let pic=this.g.RolesOf[i]===Role.None?CardArt.Avatar(GamePage.SeatTint(i),h-22):CardArt.RoleCard(this.g.RolesOf[i],(h-14)/1.5);
pic.Margin=new Thickness(12,0,14,0);
pic.VerticalAlignment=VerticalAlignment.Center;
DockPanel.SetDock(pic,Dock.Left);
d.Children.Add(pic);
let won=this.g.Winners!=null&&$C.has(this.g.Winners,i);
if(won){
let w=$init(new Border(),$o1=>{$o1.Child=Theme.Text("獲勝",15,Theme.InkText,true);$o1.Background=Theme.Brass;$o1.CornerRadius=new CornerRadius(5);$o1.Padding=new Thickness(9,1,9,3);$o1.Margin=new Thickness(0,0,14,0);$o1.VerticalAlignment=VerticalAlignment.Center;});
DockPanel.SetDock(w,Dock.Right);
d.Children.Add(w);
}
let sp=$init(new StackPanel(),$o1=>{$o1.VerticalAlignment=VerticalAlignment.Center;});
sp.Children.Add(Theme.Text($s(this.g.Players[i])+$s((i===this.g.Me?"（你）":"")),20,Theme.Paper,true));
sp.Children.Add(Theme.Text($s((this.g.RolesOf[i]===Role.None?"":$s(Roles.Get(this.g.RolesOf[i]).Name)+"・"))+$s((this.g.Factions==null?"":Names.Of$3(this.g.Factions[i]))),17,Theme.Dim,true));
if(this.g.Joined!=null&&this.g.Joined[i]){
let j=GamePage.JoinTag(this.g.Factions[i],13);
j.HorizontalAlignment=HorizontalAlignment.Left;
j.Margin=new Thickness(0,2,0,0);
sp.Children.Add(j);
}
d.Children.Add(sp);
let name=this.g.Players[i];
let card=$init(new Border(),$o1=>{$o1.Cursor=Cursors.Hand;$o1.Child=d;$o1.Width=400;$o1.Height=h;$o1.Margin=new Thickness(0,0,0,8);$o1.Background=Theme.Panel;$o1.BorderBrush=won?Theme.Brass:Theme.Line;$o1.BorderThickness=new Thickness(1.5);$o1.CornerRadius=new CornerRadius(8);});
$ev(card,"MouseLeftButtonUp",((s,e)=>{
e.Handled=true;
Sound.Play("按鈕");
this.Search($T.String_Trim(this.find.Text)===name?"":name);
}));
this.people.Children.Add(card);
}
}
 Search(s){
this.find.Text=s;
this.List();
}
 List(){
this.list.Children.Clear();
this.quick.Children.Clear();
let key=GameLog.Keys(this.find.Text);
let l=this.g.Pick(key);
let now=$T.String_Trim(this.find.Text);
for(let s of $it(["試探","鎖定","識破","傳出","獲得","發動","燒毀","身份","死亡"])){
let k=s;
let on=now===k;
let b=Theme.Button(k,(()=>this.Search(on?"":k)),on?Theme.BrassDark:Theme.PanelHi,16,70,36);
b.Margin=new Thickness(0,0,8,0);
this.quick.Children.Add(b);
}
for(let x of $it(l)){
let r=this.g.Row(x,18*Math.min(1.3,Settings.TextScale),key);
r.Width=850;
r.HorizontalAlignment=HorizontalAlignment.Left;
this.list.Children.Add(r);
}
this.count.Text=key.length===0?"":$L.Count(l,((x)=>!x.Lap))+" 筆";
if(key.length>0&&l.length===0){this.list.Children.Add(Theme.Text("沒有符合的紀錄",18,Theme.Dim));}
}
 constructor(log,close){super();this.g=log;
this.Width=1440;
this.Height=860;
this.Background=Theme.Felt;
let t=Theme.Text("對局紀錄",46,Theme.Paper,true);
t.FontFamily=Theme.Kai;
Theme.At(t,40,24,this);
Theme.At(this.choose,290,32,this);
Theme.At(Theme.Button("關閉",close,null,18,120,44),1280,28,this);
let box=$init(new Border(),$o1=>{$o1.Width=920;$o1.Height=690;$o1.Background=Theme.Ink;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1.5);$o1.CornerRadius=new CornerRadius(10);$o1.Padding=new Thickness(24,10,10,10);});
this.find=MenuPage.Box("",300);
this.find.MaxLength=30;
this.find.ToolTip="輸入玩家、角色、卡牌或技能名稱，空白隔開可以同時找多個";
$ev(this.find,"TextChanged",((s,e)=>this.List()));
Theme.At(this.find,660,33,this);
Theme.At(Theme.Button("清除",(()=>this.Search("")),null,16,64,40),968,33,this);
Theme.At(this.count,1046,42,this);
Theme.At(this.quick,40,94,this);
this.view=$init(new ScrollViewer(),$o1=>{$o1.Content=this.list;$o1.Width=882;$o1.Height=666;$o1.VerticalScrollBarVisibility=ScrollBarVisibility.Auto;});
box.Child=this.view;
Theme.At(box,40,142,this);
Theme.At(this.people,1000,96,this);
this.Fill();}
}
class GamePage_Shard{
 E=null;
 Move=new TranslateTransform();
 Turn=new RotateTransform();
 C=new Point(0,0);
 Far=0;
 Seed=0;
}
class GamePage_Bit{
 S=null;
 A=0;
 R=0;
 V=0;
 W=0;
 P=0;
}
class Update{
 Version=null;
 Date=null;
 Items=null;
 constructor(version,date,items){this.Version=version;
this.Date=date;
this.Items=items;}
}
class NewsPage extends Canvas{
 constructor(close){super();this.Width=1440;
this.Height=860;
this.Background=Theme.Felt;
Settings.SeenNews="4.8";
Settings.Save();
let t=Theme.Text("更新內容",46,Theme.Paper,true);
t.FontFamily=Theme.Kai;
Theme.At(t,220,24,this);
Theme.At(Theme.Button("關閉",close,null,18,120,44),1100,28,this);
let list=$init(new StackPanel(),$o1=>{$o1.Width=1000;});
for(let i=0;i<NewsPage.All.length;i++){
let u=NewsPage.All[i];
let now=i===0;
let sp=$init(new StackPanel(),$o1=>{$o1.Margin=new Thickness(26,14,26,16);});
let head=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;$o1.Margin=new Thickness(0,0,0,6);});
sp.Children.Add(head);
head.Children.Add(Theme.Text("v"+$s(u.Version),now?28:22,Theme.Brass,true));
let d=Theme.Text(u.Date,16,Theme.Dim);
d.Margin=new Thickness(14,0,14,2);
d.VerticalAlignment=VerticalAlignment.Bottom;
head.Children.Add(d);
if(now){head.Children.Add($init(new Border(),$o1=>{$o1.Child=Theme.Text("本次更新",15,Theme.InkText,true);$o1.Background=Theme.Brass;$o1.CornerRadius=new CornerRadius(5);$o1.Padding=new Thickness(10,2,10,3);$o1.VerticalAlignment=VerticalAlignment.Center;}));}
for(let s of $it(u.Items)){
let row=$init(new DockPanel(),$o1=>{$o1.LastChildFill=true;$o1.Margin=new Thickness(0,3,0,3);});
let dot=Theme.Text("•",now?19:17,Theme.Brass,true);
dot.Width=20;
DockPanel.SetDock(dot,Dock.Left);
row.Children.Add(dot);
let x=Theme.Text(s,now?19:17,now?Theme.Paper:Theme.Dim);
x.LineHeight=now?28:25;
row.Children.Add(x);
sp.Children.Add(row);
}
list.Children.Add($init(new Border(),$o1=>{$o1.Child=sp;$o1.Width=1000;$o1.Margin=new Thickness(0,0,0,12);$o1.Background=Theme.Panel;$o1.BorderBrush=now?Theme.Brass:Theme.Line;$o1.BorderThickness=new Thickness(1.5);$o1.CornerRadius=new CornerRadius(10);}));
}
Theme.At($init(new ScrollViewer(),$o1=>{$o1.Content=list;$o1.Width=1020;$o1.Height=744;$o1.VerticalScrollBarVisibility=ScrollBarVisibility.Auto;}),220,96,this);}
}
$lazy(NewsPage,{
 All:()=>[new Update("4.8","2027-01-02",["修正圖鑑觀看動畫時，部分音效沒有播出、部分特效沒有顯示","圖鑑的技能動畫改為播放完整過程，包含翻牌、抽牌、燒毀、放置情報等後續動作","重新設計技能動畫：天衣無縫、變裝、逆轉、犧牲、螳螂捕蟬、出賣、情敵、詭計、部屬","仇恨：酒漬更明顯，中央半透明，看得到被潑的角色","嚴刑：對方被綁在直立的手術床上，吊燈持續搖擺，手牌噴光後才關燈","所有限定技能發動時改用新的統一音效，更緊繃、更有壓迫感","限定技能一律先播放動畫，再棄牌、傳情報或結算（出賣、仇恨、點射、殺意、黑色之吻、急中生智）","變裝：丟出鎖定牌改成用準心瞄準目標，對正後上膛鎖定","犧牲：拿掉兩張卡飛出去的動畫，節奏更緊湊","螳螂捕蟬：拿掉鳥籠上鎖的部分","攤牌的音效重做：牌砸下去改成重物撞擊地面的聲音，並和畫面對齊"]),new Update("4.7","2027-01-02",["親手殺光所有對手獲勝時，改用和「陣營殺光所有對手」相同的槍擊彈孔特效"]),new Update("4.6","2027-01-02",["主選單的角色圖鑑可以觀看每位角色的技能動畫與特殊勝利動畫，播放中點一下牌桌可以跳過","限定技能播過專屬動畫後，不再重複跑通用的橫條動畫（冷血之後的每張鎖定、殺身成仁接著的英雄本色）","角色圖鑑試聽台詞時，播下一句會立刻停掉前一句","瘋狂難度更積極：會用調虎離山、調包把情報弄到自己手上；醬油依各自的機密任務主動出擊，致命香水會先存情報、找機會換身份當場獲勝"]),new Update("4.5","2027-01-02",["角色技能與機密任務改以《風聲・黑名單》規則書為準，25 位角色逐一核對；v4.2 依另一篇網路整理做的技能改動全部還原","六姐的嚴刑恢復為棄掉對方全部手牌（限定）；小白收買 4 張；老金抽 6 放回 2；鋼鐵特工K 任務為集齊 4 張識破","職業殺手的預謀、貝雷帽的換日打出的鎖定可以被識破","大美女的愛情在自己回合傳遞情報時也能使用"]),new Update("4.4","2027-01-02",["老鬼亮出角色後，電腦不會再為了查身份去試探他；只有情報處長、六姐沒有別人可試探時，才會為了技能的好處對他使用"]),new Update("4.3","2027-01-02",["刀鋒的殺意、六姐的嚴刑改回限定技能，每局只能發動一次（嚴刑的效果仍是放置 1 張黑色情報）"]),new Update("4.2","2027-01-02",["身份自動標記：確定場上已經沒有醬油時（已死亡、換了陣營，或你自己就是醬油），「不是軍情」會直接標成潛伏，「不是潛伏」標成軍情","角色技能改照風聲黑名單：血染玫瑰最多放「翻出的黑色牌張數＋1」張；收買改為交出（6－自己情報顏色數）張手牌","老金：棄車保帥抽 5 放回 1；釜底抽薪改成獲得任何情報都能用、每回合一次、只放給另一人 1 張","譯電員：新增「解碼」，黑色密電手牌可當破譯；洞悉只對破譯有效；速譯每回合一次。老槍的合謀、柒佰的聯動、情報處長的偷龍轉鳳也是每回合一次","鋼鐵特工K：掩護改成把別人的 1 張黑色情報移到自己面前再蓋伏；任務改成集齊 4 張鎖定","六姐：嚴刑改成放 1 張黑色情報，不限次數。刀鋒：殺意不限次數。柒佰：風度改成讓他獲勝的情報若來自一位女性，她一同勝利","福爾摩斯的揭露也能翻直達；大美女的愛情在自己回合傳遞情報時也能用；禮服蒙面人的英雄可以放回任何 1 張手牌；貝雷帽的逆轉只對黑色情報觸發；怪盜九九的陽謀不含自己傳的情報","黃雀的黃雀在後：對方沒死就要蓋伏；致命香水的臨危受命之後可以把 1 張情報和牌庫頂調換","任務調整：大美女要面前沒有黑色情報；閃靈改成對方紅藍情報不超過 2 張；貝雷帽、老金的紅藍手牌不含混色牌"]),new Update("4.1","2027-01-02",["聊天室可以改成和對局紀錄左右並排，按聊天室上方的「左右並排／上下排列」隨時切換","回等候室的過場動畫：卷宗上的照片改成這一局的贏家，並寫上玩家名稱"]),new Update("4.0","2027-01-02",["對局紀錄：有人的情報數量變動時，會列出他目前的紅、藍、黑張數","修正電腦要殺人時的語音沒有即時播出、到結算才出現","新增四段過場動畫：房主按下開始、所有人選完角色（點一下可以跳過）、離開對局、結算後回等候室","全新卡背：功能卡、角色卡、陣營卡各有自己的圖案","勾選用角色名稱代替玩家名稱時，試探紀錄、提示文字、動畫等地方也一起套用","電腦更聰明：蝮蛇不會太早開合金裝備、開了也不會再浪費燒毀；不再重複燒毀、截獲或調離同一個目標"]),new Update("3.9","2027-01-02",["燒毀特效重做：情報從四周著火，越燒越小塊，音效也換新","選擇要燒毀的情報時，玩家名稱下方會顯示他的角色","選牌視窗蓋住牌桌時，可以按「查看牌桌」暫時收起，看完再回來選","單機對戰可以暫停","開房時勾選的特殊規則會反底高亮","5 人、7 人標準局的「換陣營」改成可以選擇開或關","由試探或公開文件確定身份的玩家，標記會固定，不能再手動更改","角色圖鑑戰績的「機密任務」改成「醬油勝利」"]),new Update("3.8","2027-01-02",["修正嚴重錯誤：禮服蒙面人發動「英雄」、選牌放回牌庫頂時，整局會中斷並跳出「主機發生錯誤」","主選單點右上角的版本號，可以看每一版的更新內容"]),new Update("3.7","2027-01-02",["陣營名稱改成潛伏、軍情、醬油；回合流程的「收尾」改成「結束回合」","公開文件推理出的身份會自動標記，和試探的結果一起推算","對局紀錄加上「第 n 輪」、關鍵字搜尋，玩家名字改成粗體","單機模式也有聊天室，並新增快速表情","電腦會防蝮蛇這類會奪走勝利的角色；關鍵時刻會說話","蝮蛇的合金裝備擋下死亡時，有專屬動畫","結算畫面標示中途換陣營的醬油","已使用技能後面的備註改成白色"]),new Update("3.6","2027-01-02",["新增線上聊天室","點開邀請連結就會直接進房，不用輸入房號","對局紀錄可以改成顯示角色名稱，已知身份的玩家名字會上陣營色","對局結束後可以回頭查看整局紀錄","陣營文字上色：潛伏紅、軍情藍、醬油綠"]),new Update("3.5","2027-01-02",["遊戲名稱改為「風聲」"]),new Update("3.4","2027-01-02",["技能名稱照規則書分色：藍色回應式、紅色自動式、黃色限定","已發動的技能改成暗灰色；整局都不能再用的，名稱再加刪除線"]),new Update("3.3","2027-01-02",["規則改照「黑名單」規則書：試探猜中抽 1 張、亮劍可鎖定任意人數等","5 人與 7 人標準局新增「換陣營」，附全場特效","畫面會自動填滿視窗，設定裡可以選畫面比例、介面大小和全螢幕"]),new Update("3.2","2027-01-02",["電腦更積極拿情報：比較敢收看不到內容的密電，看到己方顏色經過會用截獲去搶","也會看是誰傳的，隊友傳來的較放心收、可疑的人傳來的較提防"]),new Update("3.1","2027-01-01",["限定技能特效修改：螳螂捕蟬改成鏡頭一路後拉，獵人背後還有黃雀","殺意改成放大目標一刀斬斷，換新音效","咄咄逼人改成三次逼近的特寫","反擊改成鋼鐵鐵拳連砸兩下，換成沉重的鋼鐵音效"]),new Update("3.0","2027-01-01",["主頁改成三陣營角色對峙，每次載入換不同角色","25 個限定技能都有專屬特效和音效","開房可以分開選「出牌時間」（每回合 45／90／180 秒、無限制）與「回應時間」（每次 5／10／20 秒、無限制），無限制時等太久會提示，房主可以請電腦代為決定","彈孔改成寫實的玻璃裂紋"]),new Update("2.9","2027-01-01",["介面調整：傳遞方式移到牌的左上角，手牌重疊時也看得到，並補上牌名","差一張就獲勝或死亡時數字會發亮","桌面中央顯示輪到誰和回合階段","註記改成鉛筆按鈕、情報牌放大","音量等收進「設定」","「總是不回應」縮小","等候室分區，並記住上次的房間設定","手機直拿時提示轉橫"]),new Update("2.8","2027-01-01",["試探確定對方真實陣營時，跳出「身份曝光」特效（只有看得到試探內容的人會看到）","試探紀錄簡化成只顯示結果"]),new Update("2.7","2027-01-01",["新增「遊戲說明」：回合流程、傳遞方式、勝利與死亡、功能卡（14 張都有情境範例）、結算順序、身份與角色、模式與設定、常見問題","主選單與牌桌右側都能打開"]),new Update("2.6","2027-01-01",["蝮蛇勝利動畫的裂痕重做：卡圖沿著裂縫碎開，毒牙咬穿畫面時像玻璃被擊中"]),new Update("2.5","2027-01-01",["連線新增「出牌時間」：不限時、標準、快速，時間到由電腦代為決定"]),new Update("2.4","2027-01-01",["電腦推理加強：湊滿 3 張同色卻沒獲勝的人，所有難度都知道他不是那個陣營，不再把己方顏色傳給他","看得到的致勝或致死情報不再判斷錯誤"]),new Update("2.3","2027-01-01",["牌放大時一律留在畫面內，靠近上緣的玩家不會再被切掉","上排座位的「鎖定」「調離」標籤也不再被切到"]),new Update("2.2","2027-01-01",["電腦新增「瘋狂」難度：非常積極殺人","新增 4 人模式：4 人（潛伏 1、軍情 1、醬油 2）、4 人簡易（潛伏 2、軍情 2）"]),new Update("2.1","2027-01-01",["功能卡改照「黑名單 功能卡效果」文件：新增博弈、權衡、增援、調包、轉移、公開文件，拿掉退回，牌組改為 113 張","鎖定、調虎離山、截獲、破譯、真偽莫辨的規則一併修正","技能說明：已發動的註記移到該技能最後面","每回合一次的技能改成藍字"]),new Update("2.0","2027-01-01",["角色技能與任務改用新文件：23 位角色的技能更新，每位角色新增 1 個限定技能（每局一次，黃字標示，用過標紅）","貝雷帽的任務改為手牌 3 紅 3 藍"]),new Update("1.14","2027-01-01",["偷龍轉鳳改為每次傳遞只能發動一次"]),new Update("1.13","2027-01-01",["更新戴笠、情報處長的卡面"]),new Update("1.12","2027-01-01",["新增「專長補給」：開房可勾選，技能要用的牌起手一定有一張，之後每兩次回合抽牌至少進一張","網頁版修正：角色技能全部被標成「已發動」、「離開遊戲」按了沒有反應"]),new Update("1.11","2027-01-01",["結算畫面：滑鼠移到醬油玩家上，會顯示他的獲勝條件","網頁版修正打開試探紀錄時跳出的錯誤"]),new Update("1.10","2027-01-01",["選擇要燒毀的情報時放大顯示，直接點牌就能燒","自己傳的情報回到情報處長面前時，可以先用偷龍轉鳳調換，電腦也會這樣做"]),new Update("1.9","2027-01-01",["結算畫面改版：勝利者放大顯示在上方並標出獲勝方式，其他玩家排在下方，公布角色和陣營"]),new Update("1.8","2027-01-01",["電腦玩家：直達時不再對指定對象以外的人用【調虎離山】","鎖定某人後，不再無故把直達給別人"]),new Update("1.7","2027-01-01",["電腦玩家：情報下一個就會輪到自己時，不再浪費【截獲】"]),new Update("1.6","2027-01-01",["區網開房時，房主可以分別開放「全玩家自選陣營」和「全玩家自選角色」"]),new Update("1.5","2027-01-01",["功能牌連鎖時，牌的上方標示使用順序，最後使用的標「先生效」","【識破】會標出是對哪一張牌發動"]),new Update("1.4","2027-01-01",["勝利動畫更新：蝮蛇奪走勝利改成雙眼撲咬、殲滅敵方改成槍響與彈孔、最後倖存改成橢圓形熄燈","動畫結束時不再閃出牌桌"]),new Update("1.3","2027-01-01",["新增混色牌模式（紅黑、藍黑），在等候室勾選"]),new Update("1.2","2027-01-01",["角色技能的優先權高於功能牌：視為鎖定、識破、調虎離山、截獲的技能，都不會被功能牌無效"]),new Update("1.1","2027-01-01",["單機對戰可以自己指定陣營和角色","福爾摩斯用【真相】看過的試探，也會留下紀錄"]),new Update("1.0","2027-01-01",["第一個有版本號的版本","電腦三種難度改成不同個性","傳遞中的情報標示由誰傳出","刀鋒、職業殺手、譯電員換新圖"])]});
class Session{
 static room=null;
 static link=null;
 static get IsHost(){
return Session.room!=null;
}
 static Single=false;
 static Lobby=null;
 static Game=null;
 static LastLog=null;
 static LoadDeck(file){
return Deck.Load(IOPath.Combine(AppDomain.CurrentDomain.BaseDirectory,"Data",file));
}
 static StartHost(single,port){
Session.Leave();
let r=$init(new Room(single,(()=>Session.LoadDeck("cards.csv"))),$o1=>{$o1.LoadMixed=(()=>Session.LoadDeck("cards_混色.csv"));});
let o=Settings.Lobby;
r.Preset(o[0],o[1]===1,o[2]===1,o[3]===1,o[4],o[5]===1,o[6]===1,o[7],o[8]===1);
let l=r.AddHost(Settings.Name);
if(!single){r.Listen(port);}
Session.room=r;
Session.Single=single;
Session.Attach(l);
r.Start();
}
 static Join(ip,port,done){
Session.Leave();
Session.Single=false;
let l=new RemoteLink(ip,port,Settings.Name,$seatKey(ip));
Session.Attach(l);
$init(new Thread((async ()=>{
let err=null;
try{
(await l.Connect());
}catch($e){{let ex=$e;err=ex.Message;}}
App.Win.Dispatcher.BeginInvoke((()=>{
if(Session.link!==l){return;}
if(err!=null){Session.link=null;}
done(err);
}),[]);
})),$o1=>{$o1.IsBackground=true;}).Start();
}
 static Attach(l){
Session.link=l;
$ev(l,"Received",((s,m)=>App.Win.Dispatcher.BeginInvoke((()=>{
if(Session.link===l){Session.On(m);}
}),[])));
$ev(l,"Closed",((s)=>App.Win.Dispatcher.BeginInvoke((()=>{
if(Session.link===l){
Session.Leave();
App.Win.Show(new MenuPage("連線已中斷"));
}
}),[])));
}
 static On(m){
switch(m.Kind){
case "chat":
Session.Hear(m);
return;
case "reject":case "closed":
Session.Leave();
App.Win.Show(new MenuPage(m.Text));
return;
case "lobby":
if(Session.gate!=null){
Session.gate.push(m);
return;
}
if(Session.Game!=null&&Session.Lobby==null){
let back=Session.gate=[m];
App.Win.Regroup((()=>{
if(Session.gate!==back){return;}
Session.gate=null;
if(Session.link==null){return;}
Session.Game=null;
for(let x of $it(back)){Session.On(x);}
}));
return;
}
Session.Game=null;
Session.mySeat=m.Seat;
if(Session.Lobby==null){
Session.Lobby=new LobbyPage();
App.Win.Show(Session.Lobby);
}
Session.Lobby.Update(m);
return;
}
if(Session.gate!=null){
Session.gate.push(m);
return;
}
if(Session.Game==null&&Session.Lobby!=null&&m.Kind==="event"&&m.Event.Type===Ev.Prepare){
let wait=Session.gate=[m];
App.Win.Gate((()=>{
if(Session.gate!==wait){return;}
Session.gate=null;
if(Session.link==null){return;}
Session.Lobby=null;
Session.Game=new GamePage();
App.Win.Show(Session.Game);
for(let x of $it(wait)){if(Session.Game!=null){Session.Game.On(x);}}
}));
return;
}
if(Session.Game==null){
Session.Lobby=null;
Session.Game=new GamePage();
App.Win.Show(Session.Game);
}
Session.Game.On(m);
}
 static gate=null;
 static mySeat=0;
 static Hear(m){
let c=$init(new ChatLine(),$o1=>{$o1.Name=m.Name;$o1.Text=m.Text;$o1.Seat=m.Seat;$o1.Mine=m.Seat===Session.mySeat;});
Session.Talk.push(c);
if(Session.Talk.length>200){Session.Talk.splice(0,1);}
if(Session.Game!=null){Session.Game.Talk(c);}
else {if(Session.Lobby!=null){Session.Lobby.Talk(c);}}
}
 static Send(m){
if(Session.link!=null){Session.link.Send(m);}
}
 static Leave(){
let l=Session.link;
let r=Session.room;
Session.link=null;
Session.room=null;
Session.Lobby=null;
Session.Game=null;
Session.gate=null;
Session.Talk.length=0;
if(r!=null){r.Stop();}
if(l!=null){l.Close();}
}
}
$lazy(Session,{
 WantRole:()=>Role.None,
 WantFaction:()=>Faction.None,
 Talk:()=>[]});
class MenuPage extends Canvas{
 name=MenuPage.Box(Settings.Name,260);
 ip=MenuPage.Box(new URLSearchParams(location.search).get("room")??Settings.LastIp,260);
 port=MenuPage.Box($T.Int32_ToString(Settings.Port),100);
 status=Theme.Text("",18,Theme.Bad);
 static Box(s,w){
return $init(new TextBox(),$o1=>{$o1.Text=s;$o1.Width=w;$o1.Height=40;$o1.FontSize=19;$o1.MaxLength=60;$o1.VerticalContentAlignment=VerticalAlignment.Center;$o1.Background=Theme.Ink;$o1.Foreground=Theme.Paper;$o1.CaretBrush=Theme.Paper;$o1.BorderBrush=Theme.Line;$o1.Padding=new Thickness(8,0,8,0);$o1.FontFamily=Theme.Font;});
}
 static Gap(e,top){
e.Margin=new Thickness(0,top,0,0);
return e;
}
 static Row(label,e){
let d=$init(new DockPanel(),$o1=>{$o1.LastChildFill=false;});
let t=Theme.Text(label,19,Theme.Dim);
t.Width=130;
t.VerticalAlignment=VerticalAlignment.Center;
d.Children.Add(t);
d.Children.Add(e);
return d;
}
 static Slide(p,name,min,max,now,set,show){
let s=$init(new Slider(),$o1=>{$o1.Minimum=min;$o1.Maximum=max;$o1.Value=now;$o1.Width=170;$o1.VerticalAlignment=VerticalAlignment.Center;$o1.Focusable=false;$o1.IsMoveToPointEnabled=true;});
let d=MenuPage.Row($s(name)+" "+$s(show(now)),s);
let t=d.Children[0];
t.Width=160;
t.FontSize=18;
$ev(s,"ValueChanged",((o,e)=>{
set(s.Value);
t.Text=$s(name)+" "+$s(show(s.Value));
}));
p.Children.Add(p.Children.Count===0?d:MenuPage.Gap(d,6));
return s;
}
 static SettingsPanel(){
let p=new StackPanel();
let vol=MenuPage.Slide(p,"音量",0,1,Settings.Volume,((x)=>Settings.Volume=x),((x)=>$s($T.Round(x*100))+"%"));
$ev(vol,"PreviewMouseLeftButtonUp",((s,e)=>Sound.Play("傳到下家")));
MenuPage.Slide(p,"動畫速度",0.5,3,Settings.Speed,((x)=>Settings.Speed=x),((x)=>$s($T.Double_ToString(x,"0.0"))+" 倍"));
MenuPage.Slide(p,"文字大小",0.85,1.5,Settings.TextScale,$m(Settings,"SetText"),((x)=>$s($T.Round(x*100))+"%"));
let c=$init(new CheckBox(),$o1=>{$o1.Focusable=false;$o1.IsChecked=Settings.AutoSkip;$o1.Content=Theme.Text("沒有可用的牌時，自動略過回應",16,Theme.Dim);$o1.VerticalContentAlignment=VerticalAlignment.Center;});
$ev(c,"Click",((s,e)=>Settings.AutoSkip=c.IsChecked===true));
p.Children.Add(MenuPage.Gap(c,10));
let c2=$init(new CheckBox(),$o1=>{$o1.Focusable=false;$o1.IsChecked=Settings.LogRole;$o1.Content=Theme.Text("用角色名稱代替玩家名稱",16,Theme.Dim);$o1.VerticalContentAlignment=VerticalAlignment.Center;});
$ev(c2,"Click",((s,e)=>{
Settings.SetLog(c2.IsChecked===true);
Settings.Save();
}));
p.Children.Add(MenuPage.Gap(c2,6));
let row=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;});
let pick=((title,now,next)=>{
let sp=$init(new StackPanel(),$o1=>{$o1.VerticalAlignment=VerticalAlignment.Center;});
let a=Theme.Text(title,13,Theme.Dim);
a.HorizontalAlignment=HorizontalAlignment.Center;
let b=Theme.Text(now(),17,Theme.Paper,true);
b.HorizontalAlignment=HorizontalAlignment.Center;
sp.Children.Add(a);
sp.Children.Add(b);
let box=$init(new Border(),$o1=>{$o1.Child=sp;$o1.Width=113;$o1.Height=50;$o1.Margin=new Thickness(0,0,7,0);$o1.Background=Theme.PanelHi;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1);$o1.CornerRadius=new CornerRadius(6);$o1.Cursor=Cursors.Hand;});
$ev(box,"MouseEnter",((s,e)=>box.BorderBrush=Theme.Brass));
$ev(box,"MouseLeave",((s,e)=>box.BorderBrush=Theme.Line));
$ev(box,"MouseLeftButtonUp",((s,e)=>{
e.Handled=true;
Sound.Play("按鈕");
next();
b.Text=now();
Settings.Save();
}));
row.Children.Add(box);
return box;
});
pick("畫面比例",(()=>View.Aspects[Settings.Aspect]),(()=>{
Settings.Aspect=(Settings.Aspect+1)%View.Aspects.length;
App.Win.Again();
}));
pick("介面大小",(()=>View.Sizes[Settings.UiSize]),(()=>{
Settings.UiSize=(Settings.UiSize+1)%View.Sizes.length;
Settings.SetText(Settings.TextScale);
}));
pick("顯示",(()=>"全螢幕"),(()=>App.Win.ToggleFull()));
p.Children.Add(MenuPage.Gap(row,10));
return p;
}
 CheckName(){
if(Settings.Name.length>0){return true;}
this.status.Text="請先輸入你的名字";
return false;
}
 ReadPort(p){
if($T.Int32_TryParse($T.String_Trim(this.port.Text),{get v(){return p.v;},set v($){p.v=$;}})&&p.v>0&&p.v<65536){
Settings.Port=p.v;
return true;
}
this.status.Text="連接埠必須是 1 到 65535 的數字";
return false;
}
 Host(single){
let p;
if(!this.CheckName()||!this.ReadPort({get v(){return p;},set v($){p=$;}})){return;}
Settings.Save();
try{
Session.StartHost(single,p);
}catch($e){{this.status.Text="連接埠 "+p+" 已被其他程式使用，請換一個號碼";}}
}
 Join(){
let p;
if(!this.CheckName()||!this.ReadPort({get v(){return p;},set v($){p=$;}})){return;}
let h=$T.String_Trim(this.ip.Text);
if(h.length===0){
this.status.Text="請輸入房號（顯示在房主的等候室），或直接打開朋友傳來的連結";
return;
}
Settings.LastIp=h;
Settings.Save();
this.status.Text="正在連線到房間 "+$s(h)+" …";
Session.Join(h,p,((err)=>{
if(err!=null){this.status.Text="無法加入房間 "+$s(h)+"\n"+$s(err);}
}));
}
 SeamT=MenuPage.Wide([(-40),327,606,930]);
 SeamB=MenuPage.Wide([(-40),229,508,832]);
 static Wide(x){
let k=View.Extra/3;
return [x[0],x[1]+k,x[2]+k*2,x[3]+k*3];
}
 alive=true;
 Dispose(){
this.alive=false;
}
 static PickThree(){
let pool=$L.ToList($L.OrderBy($L.Where([...MenuPage.Looks.keys()],((r)=>!$C.has(MenuPage.last,r))),((r)=>MenuPage.dice.Next())));
let take=((ok)=>{
let r=$L.First(pool,((q)=>ok($dg(MenuPage.Looks,q))));
$C.remove(pool,r);
return r;
});
let l=take(((k)=>k.Face>=0||k.Turn));
let b=take(((k)=>k.Face<=0||k.Turn));
let m=take(((k)=>true));
MenuPage.last=[l,m,b];
return MenuPage.last;
}
 Standoff(){
let who=MenuPage.PickThree();
let side=[Faction.Lurker,Faction.Bystander,Faction.Bureau];
let hue=["#C8202C","#B98A2E","#1E62C0"],glow=["#FF5A5F","#FFD27A","#6FB1FF"];
let art=$init(new Canvas(),$o1=>{$o1.Width=View.W;$o1.Height=860;$o1.IsHitTestVisible=false;});
this.Children.Add(art);
let slide=$arr(3,null);
let zoom=$arr(3,null);
let seams=[];
let inv=CultureInfo.InvariantCulture;
let pt=((x,y)=>$s($T.Double_ToString(x,"0",inv))+","+$s($T.Double_ToString(y,"0",inv)));
for(let i=0;i<3;i++){
let k=$dg(MenuPage.Looks,who[i]);
let a0=this.SeamT[i],a1=this.SeamT[i+1],b0=this.SeamB[i],b1=this.SeamB[i+1],faceY=268,mid=(a0+a1)/2-(a0-b0)*faceY/860+(i===0?16:i===2?(-24):0),s=Math.max((Math.max(a1,b1)-Math.min(a0,b0))/720,Math.max(0.81,Math.min(1.4,288/(k.H*1080)))),w=720*s,h=1080*s;
let flip=k.Turn&&(i===0&&k.Face<0||i===2&&k.Face>0);
let fx=flip?1-k.X:k.X,x=mid-fx*w,y=Math.min(0,faceY-k.Y*h);
x=Math.min(x,Math.min(a0,b0));
x=Math.max(x,Math.max(a1,b1)-w);
let cell=$init(new Canvas(),$o1=>{$o1.Width=View.W;$o1.Height=860;$o1.Clip=Geometry.Parse("M"+$s(pt(a0,0))+" L"+$s(pt(a1,0))+" L"+$s(pt(b1,860))+" L"+$s(pt(b0,860))+"Z");});
let im=CardArt.Art("角色_"+$s(Names.Of$6(who[i])),w,h);
if(im==null){continue;}
zoom[i]=new ScaleTransform(1,1);
im.RenderTransformOrigin=new Point(fx,k.Y);
im.RenderTransform=zoom[i];
let hold=$init(new Canvas(),$o1=>{$o1.Width=w;$o1.Height=h;});
hold.Children.Add(im);
if(flip){
hold.RenderTransformOrigin=new Point(0.5,0.5);
hold.RenderTransform=new ScaleTransform((-1),1);
im.RenderTransformOrigin=new Point(k.X,k.Y);
}
Theme.At(hold,x,y,cell);
let tone=ColorConverter.ConvertFromString(hue[i]);
cell.Children.Add($init(new Rectangle(),$o1=>{$o1.Width=View.W;$o1.Height=860;$o1.Fill=new SolidColorBrush(Color.FromArgb(58,tone.R,tone.G,tone.B));}));
cell.Children.Add($init(new Rectangle(),$o1=>{$o1.Width=View.W;$o1.Height=860;$o1.Fill=new LinearGradientBrush($init(new GradientStopCollection(),$o2=>{$o2.Add(new GradientStop(Color.FromArgb(70,6,10,14),0));$o2.Add(new GradientStop(Color.FromArgb(0,6,10,14),0.2));$o2.Add(new GradientStop(Color.FromArgb(0,6,10,14),0.44));$o2.Add(new GradientStop(Color.FromArgb(238,8,13,17),0.68));$o2.Add(new GradientStop(Color.FromArgb(255,8,13,17),0.76));}),new Point(0,0),new Point(0,1));}));
cell.Children.Add($init(new Rectangle(),$o1=>{$o1.Width=View.W;$o1.Height=860;$o1.Fill=new LinearGradientBrush($init(new GradientStopCollection(),$o2=>{$o2.Add(new GradientStop(Color.FromArgb(0,tone.R,tone.G,tone.B),0.6));$o2.Add(new GradientStop(Color.FromArgb(120,tone.R,tone.G,tone.B),1));}),new Point(0,0),new Point(0,1));}));
slide[i]=new TranslateTransform();
cell.RenderTransform=slide[i];
art.Children.Add(cell);
let tx=(Math.max(0,b0)+b1-(i===2?46:0))/2+9;
let sp=$init(new StackPanel(),$o1=>{$o1.Width=250;});
let t1=Theme.Text(Names.Of$3(side[i]),25,Theme.B(glow[i]),true);
t1.HorizontalAlignment=HorizontalAlignment.Center;
let t2=Theme.Text(Names.Of$6(who[i]),18,Theme.Paper);
t2.HorizontalAlignment=HorizontalAlignment.Center;
sp.Children.Add(t1);
sp.Children.Add(t2);
sp.Children.Insert(0,$init(new Border(),$o1=>{$o1.Width=54;$o1.Height=3;$o1.Background=Theme.B(glow[i]);$o1.Margin=new Thickness(0,0,0,8);$o1.HorizontalAlignment=HorizontalAlignment.Center;}));
Theme.At(sp,tx-125,762,cell);
}
for(let i=1;i<3;i++){for(let q of $it([({T:16,A:48,R:255,G:217,B:160}),({T:7,A:112,R:255,G:201,B:138}),({T:2.5,A:255,R:255,G:243,B:220})])){
let cl=((o)=>Color.FromArgb(Math.trunc((q.A*o)),q.R,q.G,q.B));
let l=$init(new Line(),$o1=>{$o1.X1=this.SeamT[i]+2;$o1.Y1=(-4);$o1.X2=this.SeamB[i]-2;$o1.Y2=864;$o1.StrokeThickness=q.T;$o1.Opacity=0;});
l.Stroke=new LinearGradientBrush($init(new GradientStopCollection(),$o1=>{$o1.Add(new GradientStop(cl(1),0));$o1.Add(new GradientStop(cl(1),0.6));$o1.Add(new GradientStop(cl(0.12),0.69));$o1.Add(new GradientStop(cl(0.12),0.82));$o1.Add(new GradientStop(cl(0.8),0.92));$o1.Add(new GradientStop(cl(0.8),1));}),new Point(0,0),new Point(0,1));
art.Children.Add(l);
seams.push(l);
}}
let edge=Color.FromArgb(255,14,22,28);
this.Children.Add($init(new Path(),$o1=>{$o1.Data=Geometry.Parse("M"+$s(pt(this.SeamT[3]-46,0))+" L"+$s(pt(View.W,0))+" L"+$s(pt(View.W,860))+" L"+$s(pt(this.SeamB[3]-46,860))+"Z");$o1.Fill=new SolidColorBrush(edge);$o1.IsHitTestVisible=false;}));
this.Children.Add($init(new Line(),$o1=>{$o1.X1=this.SeamT[3]-46;$o1.Y1=(-4);$o1.X2=this.SeamB[3]-46;$o1.Y2=864;$o1.Stroke=Theme.Brass;$o1.StrokeThickness=2.5;$o1.IsHitTestVisible=false;}));
let white=$init(new Rectangle(),$o1=>{$o1.Width=View.W;$o1.Height=860;$o1.Fill=Theme.B("#FFF6E4");$o1.Opacity=0;$o1.IsHitTestVisible=false;});
art.Children.Add(white);
this.Enter(art,slide,zoom,seams,white);
}
 async Enter(art,slide,zoom,seams,white){
let from=[(-860),860,(-860)];
for(let s of $it(slide)){if(s==null){return;}}
(await Anim.Run(520,((x)=>{
for(let i=0;i<3;i++){
let k=1-Math.pow(1-Math.min(1,Math.max(0,x*1.25-i*0.12)),3);
slide[i].Y=from[i]*(1-k);
}
}),false));
(await Anim.Run(420,((x)=>{
white.Opacity=0.38*Math.max(0,1-x*3);
let k=Math.sin(x*34)*9*(1-x)*(1-x);
for(let i=0;i<3;i++){slide[i].X=k*(i===1?(-1):1);}
for(let s of $it(seams)){s.Opacity=Math.min(1,x*4);}
}),false));
let sparks=$L.ToList($L.Select($L.Range(0,26),((i)=>{
let q=$init(new Ellipse(),$o1=>{$o1.Width=2+i%3;$o1.Height=2+i%3;$o1.Fill=Theme.B(i%3===0?"#FFF3C4":"#FFB347");$o1.Opacity=0;});
art.Children.Add(q);
return ({E:q,L:1+i%2,P:MenuPage.dice.NextDouble(),D:MenuPage.dice.NextDouble()*80-40,V:0.7+MenuPage.dice.NextDouble()*0.6,W:MenuPage.dice.NextDouble()*6});
})));
let turn=0;
while(this.alive){
let at=turn;
(await Anim.Run(12000,((x)=>{
if(!this.alive){return;}
let z=1+0.05*(0.5-0.5*Math.cos((at+x)*3.1415926535897931));
for(let q of $it(zoom)){q.ScaleX=q.ScaleY=z;}
for(let k of $it(sparks)){
let p=((at+x)*3*k.V+k.P)%1,y=860-900*p,sx=this.SeamB[k.L]+(this.SeamT[k.L]-this.SeamB[k.L])*(1-y/860);
Canvas.SetLeft(k.E,sx+k.D*p+Math.sin(p*9+k.W)*9);
Canvas.SetTop(k.E,y);
k.E.Opacity=Math.sin(p*3.1415926535897931)*0.85;
}
}),false));
turn++;
}
}
 constructor(message){super();this.Background=Theme.Felt;
this.Width=View.W;
this.Height=860;
let dx=View.Extra;
this.Standoff();
let t=Theme.Text("風聲",146,Theme.Paper,true);
t.FontFamily=Theme.Kai;
t.IsHitTestVisible=false;
Theme.At(t,264+dx/2,508,this);
let tag=Theme.Text("潛伏與軍情的情報攻防",24,Theme.B("#F5DCA2"),true);
tag.IsHitTestVisible=false;
Theme.At(tag,298+dx/2,690,this);
let fresh=Settings.SeenNews!=="4.8";
let vt=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;});
vt.Children.Add(Theme.Text("版本 "+$s(GameVersion.Text)+"　更新內容",16,Theme.InkText,true));
if(fresh){vt.Children.Add($init(new Border(),$o1=>{$o1.Child=Theme.Plain("新",13,Theme.Paper,true);$o1.Background=Theme.Red;$o1.CornerRadius=new CornerRadius(4);$o1.Padding=new Thickness(5,0,5,1);$o1.Margin=new Thickness(8,0,0,0);$o1.VerticalAlignment=VerticalAlignment.Center;}));}
let ver=$init(new Border(),$o1=>{$o1.Child=vt;$o1.Background=Theme.Brass;$o1.BorderBrush=Theme.Brass;$o1.BorderThickness=new Thickness(2);$o1.CornerRadius=new CornerRadius(6);$o1.Padding=new Thickness(12,4,12,6);$o1.Cursor=Cursors.Hand;});
$ev(ver,"MouseEnter",((s,e)=>ver.BorderBrush=Theme.Paper));
$ev(ver,"MouseLeave",((s,e)=>ver.BorderBrush=Theme.Brass));
$ev(ver,"MouseLeftButtonUp",((s,e)=>{
e.Handled=true;
Sound.Play("按鈕");
App.Win.Show(new NewsPage((()=>App.Win.Show(new MenuPage(null)))));
}));
ver.Measure(new Size(400,60));
Theme.At(ver,1404+dx-ver.DesiredSize.Width,16,this);
if(Session.LastLog!=null){Theme.At(Theme.Button("上一局紀錄",(()=>App.Win.Show(new HistoryPage(Session.LastLog,(()=>App.Win.Show(new MenuPage(null)))))),null,16,130,36),924+dx,18,this);}
let box=$init(new StackPanel(),$o1=>{$o1.Width=480;});
Theme.At(box,924+dx,84,this);
box.Children.Add(MenuPage.Row("你的名字",this.name));
box.Children.Add(MenuPage.Gap(Theme.Button("單機對戰",(()=>this.Host(true)),Theme.Red,24,480,62),26));
box.Children.Add(MenuPage.Gap(Theme.Button("建立線上房間",(()=>this.Host(false)),Theme.Blue,24,480,62),14));
box.Children.Add(MenuPage.Gap(MenuPage.Row("房號",this.ip),26));

box.Children.Add(MenuPage.Gap(Theme.Button("加入房間",$m(this,"Join"),Theme.PanelHi,24,480,62),14));
let books=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;});
let menu=(()=>App.Win.Show(new MenuPage(null)));
box.Children.Add(MenuPage.Gap(books,14));
let help=Theme.Button("遊戲說明",(()=>App.Win.Show(new HelpPage(menu))),Theme.BrassDark,22,233,52);
help.Margin=new Thickness(0,0,14,0);
books.Children.Add(help);
books.Children.Add(Theme.Button("角色圖鑑",(()=>App.Win.Show(new CodexPage(menu,Role.LaoGui,true))),Theme.BrassDark,22,233,52));
this.status.Text=(message??"");
this.status.Height=52;
box.Children.Add(MenuPage.Gap(this.status,12));
box.Children.Add(MenuPage.Gap(MenuPage.SettingsPanel(),6));
$ev(this.name,"TextChanged",((s,e)=>{
Settings.Name=$T.String_Trim(this.name.Text);
}));}
}
$lazy(MenuPage,{
 Looks:()=>new Map([[Role.LiuJie,$init(new MenuPage_Look(),$o1=>{$o1.X=0.5;$o1.Y=0.22;$o1.H=0.27;$o1.Turn=false;})],[Role.DaoFeng,$init(new MenuPage_Look(),$o1=>{$o1.X=0.63;$o1.Y=0.26;$o1.H=0.29;$o1.Face=(-1);})],[Role.Beauty,$init(new MenuPage_Look(),$o1=>{$o1.X=0.53;$o1.Y=0.26;$o1.H=0.3;})],[Role.XiaoBai,$init(new MenuPage_Look(),$o1=>{$o1.X=0.53;$o1.Y=0.28;$o1.H=0.4;})],[Role.XiaoMaGe,$init(new MenuPage_Look(),$o1=>{$o1.X=0.46;$o1.Y=0.15;$o1.H=0.22;})],[Role.EMei,$init(new MenuPage_Look(),$o1=>{$o1.X=0.44;$o1.Y=0.28;$o1.H=0.36;$o1.Face=(-1);})],[Role.JiuJiu,$init(new MenuPage_Look(),$o1=>{$o1.X=0.42;$o1.Y=0.24;$o1.H=0.36;$o1.Face=(-1);})],[Role.Chief,$init(new MenuPage_Look(),$o1=>{$o1.X=0.48;$o1.Y=0.25;$o1.H=0.32;$o1.Face=1;})],[Role.DaiLi,$init(new MenuPage_Look(),$o1=>{$o1.X=0.5;$o1.Y=0.27;$o1.H=0.36;$o1.Face=1;})],[Role.QiBai,$init(new MenuPage_Look(),$o1=>{$o1.X=0.55;$o1.Y=0.27;$o1.H=0.32;$o1.Face=(-1);})],[Role.FuPing,$init(new MenuPage_Look(),$o1=>{$o1.X=0.55;$o1.Y=0.3;$o1.H=0.32;$o1.Face=1;})],[Role.Holmes,$init(new MenuPage_Look(),$o1=>{$o1.X=0.46;$o1.Y=0.2;$o1.H=0.28;$o1.Face=1;})],[Role.Tuxedo,$init(new MenuPage_Look(),$o1=>{$o1.X=0.46;$o1.Y=0.27;$o1.H=0.36;})],[Role.LaoQiang,$init(new MenuPage_Look(),$o1=>{$o1.X=0.51;$o1.Y=0.28;$o1.H=0.36;$o1.Face=(-1);})],[Role.LaoJin,$init(new MenuPage_Look(),$o1=>{$o1.X=0.47;$o1.Y=0.28;$o1.H=0.32;$o1.Face=1;})],[Role.LaoGui,$init(new MenuPage_Look(),$o1=>{$o1.X=0.47;$o1.Y=0.28;$o1.H=0.32;$o1.Face=1;})],[Role.Killer,$init(new MenuPage_Look(),$o1=>{$o1.X=0.48;$o1.Y=0.14;$o1.H=0.2;})],[Role.Perfume,$init(new MenuPage_Look(),$o1=>{$o1.X=0.56;$o1.Y=0.2;$o1.H=0.28;$o1.Face=(-1);})],[Role.Viper,$init(new MenuPage_Look(),$o1=>{$o1.X=0.55;$o1.Y=0.26;$o1.H=0.38;$o1.Face=1;})],[Role.Coder,$init(new MenuPage_Look(),$o1=>{$o1.X=0.5;$o1.Y=0.26;$o1.H=0.28;$o1.Face=1;})],[Role.Beret,$init(new MenuPage_Look(),$o1=>{$o1.X=0.43;$o1.Y=0.22;$o1.H=0.3;$o1.Face=(-1);$o1.Turn=false;})],[Role.SteelK,$init(new MenuPage_Look(),$o1=>{$o1.X=0.45;$o1.Y=0.25;$o1.H=0.32;$o1.Face=(-1);$o1.Turn=false;})],[Role.ShanLing,$init(new MenuPage_Look(),$o1=>{$o1.X=0.36;$o1.Y=0.24;$o1.H=0.3;$o1.Face=1;})],[Role.HuangQue,$init(new MenuPage_Look(),$o1=>{$o1.X=0.44;$o1.Y=0.28;$o1.H=0.36;$o1.Face=(-1);})],[Role.BlackRose,$init(new MenuPage_Look(),$o1=>{$o1.X=0.54;$o1.Y=0.2;$o1.H=0.3;})]]),
 dice:()=>new Random(),
 last:()=>[]});
class LobbyPage extends Canvas{
 rows=$init(new StackPanel(),$o1=>{$o1.Width=760;});
 right=$init(new StackPanel(),$o1=>{$o1.Width=400;});
 msg=Theme.Text("",18,Theme.Bad);
 chat=null;
 Talk(c){
this.chat.Show(c);
if(!c.Mine){Sound.Play("傳到下家");}
}
 static Lit(c,on){
let m=c.Margin;
c.Margin=new Thickness(0);
if(on){
let t=c.Content;
t.Foreground=Theme.InkText;
t.FontWeight=FontWeights.Bold;
}
return $init(new Border(),$o1=>{$o1.Child=c;$o1.Margin=new Thickness(Math.max(0,m.Left-8),Math.max(0,m.Top-4),0,0);$o1.Padding=new Thickness(8,3,8,4);$o1.Background=on?Theme.B("#F0C048"):Brushes.Transparent;$o1.CornerRadius=new CornerRadius(6);});
}
 static Box(page,title){
let sp=$init(new StackPanel(),$o1=>{$o1.Margin=new Thickness(18,8,10,10);});
let t=Theme.Text(title,18,Theme.Brass,true);
t.Margin=new Thickness(0,0,0,6);
sp.Children.Add(t);
page.Children.Add($init(new Border(),$o1=>{$o1.Child=sp;$o1.Width=400;$o1.Margin=new Thickness(0,0,0,8);$o1.Background=Theme.Panel;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1.5);$o1.CornerRadius=new CornerRadius(8);}));
return sp;
}
 Update(m){
this.$last=m;let host=m.Lobby[m.Seat].Host;
let now=Variant.All[m.Value];
let useRoles=!now.Simple||m.Value2===1,mine=!Session.Single&&(m.PickFaction||m.PickRole);
if(mine&&(m.WantFaction!==Session.WantFaction||m.WantRole!==Session.WantRole)){LobbyPage.SendWant();}
if(host){Settings.KeepLobby([m.Value,m.Value2,m.Mixed?1:0,m.Supply?1:0,m.Time,m.PickFaction?1:0,m.PickRole?1:0,m.Reply,m.NoSwap?1:0]);}
this.rows.Children.Clear();
this.right.Children.Clear();
for(let i=0;i<m.Lobby.length;i++){this.rows.Children.Add(this.SeatRow(i,m.Lobby[i],host,i===m.Seat,Math.min(82,(mine?452:548)/m.Lobby.length-8)));}
if(mine){this.NetPick(m,now,useRoles);}
{
let y=124+m.Lobby.length*(Math.min(82,(mine?452:548)/m.Lobby.length-8)+8)+(mine?96:0)+4;
Canvas.SetTop(this.chat,y);
this.chat.Tall(842-y);
}
let page=this.right;
let right1=LobbyPage.Box(page,"人數"),right2=LobbyPage.Box(page,"規則"),right3=Session.Single?LobbyPage.Box(page,"我的選擇"):LobbyPage.Box(page,"連線");
let grid=$init(new WrapPanel(),$o1=>{$o1.Width=372;});
for(let i=0;i<Variant.All.length;i++){
let k=i;
let on=i===m.Value;
let b=Theme.Button(Variant.All[i].Name,(()=>{
if(host&&!on){Session.Send($init(new Msg(),$o1=>{$o1.Kind="variant";$o1.Value=k;}));}
}),on?Theme.BrassDark:Theme.PanelHi,17,115,36);
b.Padding=new Thickness(4,0,4,0);
b.Margin=new Thickness(0,0,9,7);
if(!host){b.IsEnabled=false;}
grid.Children.Add(b);
}
right1.Children.Add(grid);
let info=Theme.Text($s(now.Describe())+$s((now.Simple?"":"\n醬油要完成角色牌上的機密任務，個人獲勝")),16,Theme.Paper);
info.Margin=new Thickness(0,2,0,0);
info.LineHeight=24;
right1.Children.Add(info);
if(now.Simple){
let c=$init(new CheckBox(),$o1=>{$o1.IsChecked=m.Value2===1;$o1.IsEnabled=host;$o1.Content=Theme.Text("使用角色牌與技能",18,Theme.Paper);$o1.VerticalContentAlignment=VerticalAlignment.Center;$o1.Margin=new Thickness(0,10,0,0);});
$ev(c,"Click",((o,e)=>Session.Send($init(new Msg(),$o1=>{$o1.Kind="roles";$o1.Value=c.IsChecked===true?1:0;}))));
right1.Children.Add(c);
}
else {
let t=Theme.Text("開局每人發 "+Engine.RoleChoices(now.Players)+" 張角色牌選 1 張，可以重骰一次",16,Theme.Dim);
t.Margin=new Thickness(0,6,0,0);
right1.Children.Add(t);
}
let mx=$init(new CheckBox(),$o1=>{$o1.IsChecked=m.Mixed;$o1.IsEnabled=host;$o1.Content=Theme.Text("混色牌模式（加入紅黑、藍黑牌）",18,Theme.Paper);$o1.VerticalContentAlignment=VerticalAlignment.Center;$o1.Margin=new Thickness(0,10,0,0);$o1.ToolTip="部分單色牌換成混色牌，總張數不變。混色牌同時算兩種顏色：既能湊齊獲勝，也算一張假情報。";});
$ev(mx,"Click",((o,e)=>Session.Send($init(new Msg(),$o1=>{$o1.Kind="mixed";$o1.Value=mx.IsChecked===true?1:0;}))));
right2.Children.Add(LobbyPage.Lit(mx,m.Mixed));
let su=$init(new CheckBox(),$o1=>{$o1.IsChecked=m.Supply&&useRoles;$o1.IsEnabled=host&&useRoles;$o1.Content=Theme.Text("專長補給（技能要用的牌保證抽得到）",18,useRoles?Theme.Paper:Theme.Dim);$o1.VerticalContentAlignment=VerticalAlignment.Center;$o1.Margin=new Thickness(0,10,0,0);$o1.ToolTip="起手 3 張一定有一張，之後每兩次回合抽牌至少進一張。抽牌張數不變。\n柒佰：鎖定　致命香水：鎖定或調虎離山　情報處長、六姐、戴笠：試探　譯電員：破譯或識破";});
$ev(su,"Click",((o,e)=>Session.Send($init(new Msg(),$o1=>{$o1.Kind="supply";$o1.Value=su.IsChecked===true?1:0;}))));
right2.Children.Add(LobbyPage.Lit(su,m.Supply&&useRoles));
if(now.Bystander===1){
let sw=$init(new CheckBox(),$o1=>{$o1.IsChecked=!m.NoSwap;$o1.IsEnabled=host;$o1.Content=Theme.Plain("換陣營（醬油可以加入死者的陣營）",18,Theme.Paper);$o1.VerticalContentAlignment=VerticalAlignment.Center;$o1.Margin=new Thickness(0,10,0,0);$o1.ToolTip="第一位潛伏或軍情的人死亡時，醬油可以放棄機密任務、加入他的陣營，改成集滿 3 張該陣營的情報獲勝。加入後所有人都會知道。";});
$ev(sw,"Click",((o,e)=>Session.Send($init(new Msg(),$o1=>{$o1.Kind="swap";$o1.Value=sw.IsChecked===true?1:0;}))));
right2.Children.Add(LobbyPage.Lit(sw,!m.NoSwap));
}
if(!Session.Single){
let pick=((word,kind,sec,now2,tip)=>{
let tm=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;$o1.Margin=new Thickness(0,7,0,0);});
right2.Children.Add(tm);
let tl=Theme.Text(word,16,Theme.Dim);
tl.Width=72;
tl.VerticalAlignment=VerticalAlignment.Center;
tm.Children.Add(tl);
for(let k of $it([1,2,3,0])){
let v=k;
let on=now2===v;
let b=Theme.Button(sec[v]===0?"無限制":sec[v]+" 秒",(()=>{
if(host&&!on){Session.Send($init(new Msg(),$o1=>{$o1.Kind=kind;$o1.Value=v;}));}
}),on?Theme.BrassDark:Theme.PanelHi,15,v===0?68:66,32);
b.Padding=new Thickness(2,0,2,0);
b.Margin=new Thickness(0,0,6,0);
if(!host){b.IsEnabled=false;}
b.ToolTip=tip(v);
tm.Children.Add(b);
}
});
pick("出牌時間","time",Room.Turns,m.Time,((v)=>v===0?"自己的回合不倒數。":"每個回合合計 "+Room.Turns[v]+" 秒，等別人回應和播放動畫時不計時。\n時間用完，這回合剩下的動作由電腦完成。\n別人回合時的決定（例如收不收情報）每次 "+Room.Others[v]+" 秒，選角色、換手牌 "+Room.Starts[v]+" 秒。"));
pick("回應時間","reply",Room.Replies,m.Reply,((v)=>v===0?"回應別人的牌或技能時不倒數。\n等太久時會顯示提示，房主可以請電腦代為決定。":"每次回應別人的牌或技能限 "+Room.Replies[v]+" 秒，時間到當作不回應。"));
}
if(!Session.Single){
let pr=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;$o1.Margin=new Thickness(0,10,0,0);});
right2.Children.Add(pr);
pr.Children.Add(Theme.Text("全玩家自選",18,Theme.Dim));
let tick=((word,kind,on,can,tip)=>{
let c=$init(new CheckBox(),$o1=>{$o1.IsChecked=on;$o1.IsEnabled=host&&can;$o1.Content=Theme.Text(word,18,can?Theme.Paper:Theme.Dim);$o1.VerticalContentAlignment=VerticalAlignment.Center;$o1.Margin=new Thickness(18,0,0,0);$o1.ToolTip=tip;});
$ev(c,"Click",((o,e)=>Session.Send($init(new Msg(),$o1=>{$o1.Kind=kind;$o1.Value=c.IsChecked===true?1:0;}))));
pr.Children.Add(LobbyPage.Lit(c,on&&can));
});
tick("陣營","pickfaction",m.PickFaction,true,"每位玩家可以秘密選擇想要的陣營，想要的人超過名額時抽籤。");
tick("角色","pickrole",m.PickRole,useRoles,"每位玩家可以指定角色，多人選同一位時抽籤，沒抽中的照一般方式選角色。");
}
if(host&&!Session.Single){
let h=Theme.Text("朋友點開網址就會直接進房，也可以輸入房號",18,Theme.Dim);
h.Margin=new Thickness(0,0,0,2);
right3.Children.Add(h);
for(let s of $it(LobbyPage.LocalIps())){right3.Children.Add($init(new TextBox(),$o1=>{$o1.Text=s;$o1.IsReadOnly=true;$o1.FontSize=21;$o1.FontWeight=FontWeights.Bold;$o1.Foreground=Theme.Brass;$o1.Background=Brushes.Transparent;$o1.BorderThickness=new Thickness(0);$o1.FontFamily=Theme.Mono;}));}
if(Net.code){right3.Children.Insert(1,Net.button());}
}
if(!host){right3.Children.Add(Net.button());right3.Children.Add(Theme.Text("房號 "+Net.room,18,Theme.Dim));}
if(Session.Single){this.SoloPick(right3,now,useRoles);}
this.msg.Text=(m.Text??(host?"":"等待房主開始遊戲"));
this.msg.Foreground=m.Text!=null?Theme.Bad:Theme.Dim;
this.msg.Margin=new Thickness(0,2,0,4);
page.Children.Add(this.msg);
if(host){page.Children.Add(Theme.Button("開始遊戲",(()=>LobbyPage.Start(now,m.Value2===1)),Theme.Red,26,400,52));}
let leave=Theme.Button("離開",(()=>{
Session.Leave();
App.Win.Show(new MenuPage(null));
}),null,18,400,42);
leave.Margin=new Thickness(0,8,0,0);
page.Children.Add(leave);
}
 static Start(now,roles){
let useRoles=!now.Simple||roles;
let f=Session.WantFaction===Faction.Bystander&&now.Bystander===0?Faction.None:Session.WantFaction;
Session.Send(Session.Single?$init(new Msg(),$o1=>{$o1.Kind="start";$o1.Value=(useRoles?Session.WantRole:Role.None);$o1.Value2=f;}):$init(new Msg(),$o1=>{$o1.Kind="start";}));
}
 SoloPick(right,now,useRoles){
let h=Theme.Text("我的陣營",16,Theme.Dim);
h.Margin=new Thickness(0,0,0,5);
right.Children.Add(h);
right.Children.Add(LobbyPage.FactionRow(now,null));
let h2=Theme.Text("我的角色",16,Theme.Dim);
h2.Margin=new Thickness(0,9,0,5);
right.Children.Add(h2);
right.Children.Add(this.RoleButton(useRoles,368,null));
}
 static SendWant(){
Session.Send($init(new Msg(),$o1=>{$o1.Kind="want";$o1.Value=Session.WantRole;$o1.Value2=Session.WantFaction;}));
}
 NetPick(m,now,useRoles){
let p=$init(new StackPanel(),$o1=>{$o1.Margin=new Thickness(16,8,16,10);});
p.Children.Add(Theme.Text("我的選擇（只有你看得到；想選的人超過名額時抽籤）",16,Theme.Dim));
let row=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;$o1.Margin=new Thickness(0,6,0,0);});
p.Children.Add(row);
if(m.PickFaction){
let f=LobbyPage.FactionRow(now,$m(LobbyPage,"SendWant"));
f.Margin=new Thickness(0,0,10,0);
row.Children.Add(f);
}
if(m.PickRole){row.Children.Add(this.RoleButton(useRoles,m.PickFaction?318:400,$m(LobbyPage,"SendWant")));}
this.rows.Children.Add($init(new Border(),$o1=>{$o1.Child=p;$o1.Background=Theme.Panel;$o1.BorderBrush=Theme.BrassDark;$o1.BorderThickness=new Thickness(1.5);$o1.CornerRadius=new CornerRadius(8);}));
}
 static FactionRow(now,changed){
let row=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;});
let all=[];
for(let f of $it([Faction.None,Faction.Lurker,Faction.Bureau,Faction.Bystander])){
let k=f;
let can=k!==Faction.Bystander||now.Bystander>0;
if(!can&&changed==null&&Session.WantFaction===k){Session.WantFaction=Faction.None;}
let b=Theme.Button(k===Faction.None?"隨機":Names.Of$3(k),(()=>{
Session.WantFaction=k;
LobbyPage.Paint(all);
if(changed!=null){changed();}
}),Theme.PanelHi,16,k===Faction.None?62:95,40);
b.Padding=new Thickness(2,0,2,0);
b.Margin=new Thickness(0,0,6,0);
b.IsEnabled=can;
if(!can){b.Opacity=0.4;}
b.Tag=k;
all.push(b);
row.Children.Add(b);
}
LobbyPage.Paint(all);
return row;
}
 RoleButton(useRoles,width,changed){
let pick=null;
let done=(()=>{
if(changed!=null){changed();}
(pick.Child).Text=LobbyPage.RoleWord(true);
pick.Background=Session.WantRole!==Role.None?Theme.BrassDark:Theme.PanelHi;
});
pick=Theme.Button(LobbyPage.RoleWord(useRoles),(()=>this.RoleMenu(done)),useRoles&&Session.WantRole!==Role.None?Theme.BrassDark:Theme.PanelHi,17,width,changed==null?46:42);
pick.IsEnabled=useRoles;
if(!useRoles){pick.Opacity=0.5;}
return pick;
}
 static RoleWord(useRoles){
return !useRoles?"這局不使用角色牌":Session.WantRole===Role.None?"隨機（開局再選）　點此指定":$s(Roles.Get(Session.WantRole).Name)+"　點此更換";
}
 static Paint(l){
for(let b of $it(l)){
let on=b.Tag===Session.WantFaction;
b.Background=on?Theme.Ink:Theme.PanelHi;
b.BorderBrush=on?Theme.Brass:Theme.Line;
b.BorderThickness=new Thickness(on?2.5:1);
}
}
 RoleMenu(done){
let g=$init(new Canvas(),$o1=>{$o1.Width=1440;$o1.Height=860;$o1.Background=Theme.B("#F00E141A");});
this.Children.Add(g);
let close=(()=>{
this.Children.Remove(g);
done();
});
Theme.At(Theme.Text("選擇你的角色",38,Theme.Paper,true),40,24,g);
Theme.At(Theme.Text("滑鼠移到牌上看技能，點一下就選定",17,Theme.Dim),300,42,g);
let side=$init(new Border(),$o1=>{$o1.Width=274;$o1.Height=640;$o1.Background=Theme.Panel;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1);$o1.CornerRadius=new CornerRadius(8);$o1.Padding=new Thickness(12,8,12,8);});
Theme.At(side,1138,92,g);
let show=((r)=>side.Child=r===Role.None?Theme.Text("隨機：開局時從發到的角色牌中選 1 張，可以重骰一次。",17,Theme.Paper):GamePage.RoleTextFit(Roles.Get(r),248,16,620));
let ids=[Role.None];
$C.addRange(ids,$L.Select(Roles.All,((r)=>r.Id)));
for(let i=0;i<ids.length;i++){
let r=ids[i];
let c=$init(new Grid(),$o1=>{$o1.Width=114;$o1.Height=171;$o1.Cursor=Cursors.Hand;$o1.Background=Brushes.Transparent;});
c.Children.Add(r===Role.None?CardArt.RoleBack(114):CardArt.RoleCard(r,114));
if(r===Role.None){
let t=Theme.Text("隨機",26,Theme.Paper,true);
t.HorizontalAlignment=HorizontalAlignment.Center;
t.VerticalAlignment=VerticalAlignment.Bottom;
t.Margin=new Thickness(0,0,0,16);
c.Children.Add(t);
}
let edge=$init(new Border(),$o1=>{$o1.BorderBrush=Theme.Good;$o1.BorderThickness=new Thickness(r===Session.WantRole?5:0);$o1.CornerRadius=new CornerRadius(8);});
c.Children.Add(edge);
$ev(c,"MouseEnter",((o,e)=>{
show(r);
edge.BorderThickness=new Thickness(r===Session.WantRole?5:3);
}));
$ev(c,"MouseLeave",((o,e)=>edge.BorderThickness=new Thickness(r===Session.WantRole?5:0)));
$ev(c,"MouseLeftButtonUp",((o,e)=>{
Session.WantRole=r;
Sound.Play("傳到下家");
close();
}));
Theme.At(c,40+i%9*121,92+Math.trunc(i/9)*180,g);
}
show(Session.WantRole);
Theme.At(Theme.Button("取消",close,null,19,160,48),1195,760,g);
}
 SeatRow(i,s,host,me,h){
let d=$init(new DockPanel(),$o1=>{$o1.LastChildFill=false;});
let av=CardArt.Avatar(s.Kind===SeatKind.Open?Theme.Line:GamePage.SeatTint(i),Math.min(54,h-12));
av.Margin=new Thickness(16,0,16,0);
d.Children.Add(av);
let n=Theme.Text(s.Kind===SeatKind.Open?"空位":$s(s.Name)+$s((me?"（你）":"")),23,s.Kind===SeatKind.Open?Theme.Dim:Theme.Paper,true);
n.VerticalAlignment=VerticalAlignment.Center;
d.Children.Add(n);
let opt=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;$o1.VerticalAlignment=VerticalAlignment.Center;$o1.Margin=new Thickness(0,0,14,0);});
DockPanel.SetDock(opt,Dock.Right);
if(host&&!s.Host){
if(!Session.Single){opt.Children.Add(LobbyPage.Pick(s.Kind===SeatKind.Human?"移出":"等待玩家",s.Kind===SeatKind.Open,i,SeatKind.Open,0));}
for(let l=0;l<LobbyPage.Levels.length;l++){opt.Children.Add(LobbyPage.Pick(Session.Single?LobbyPage.Levels[l]:"電腦"+$s(LobbyPage.Levels[l]),s.Kind===SeatKind.Ai&&s.Level===l,i,SeatKind.Ai,l));}
}
else {opt.Children.Add(Theme.Text(s.Host?"房主":s.Kind===SeatKind.Ai?"電腦・"+$s(LobbyPage.Levels[s.Level]):s.Kind===SeatKind.Human?"玩家":"等待加入",18,Theme.Dim));}
d.Children.Add(opt);
return $init(new Border(),$o1=>{$o1.Child=d;$o1.Height=h;$o1.Margin=new Thickness(0,0,0,8);$o1.CornerRadius=new CornerRadius(8);$o1.Background=Theme.Panel;$o1.BorderBrush=me?Theme.Brass:Theme.Line;$o1.BorderThickness=new Thickness(1.5);});
}
 static Pick(s,on,seat,k,lv){
let b=Theme.Button(s,(()=>{
if(!on){Session.Send($init(new Msg(),$o1=>{$o1.Kind="seat";$o1.Seat=seat;$o1.Value=k;$o1.Value2=lv;}));}
}),on?Theme.BrassDark:Theme.PanelHi,16,NaN,Session.Single?40:36);
b.Padding=new Thickness(12,0,12,0);
b.Margin=new Thickness(8,0,0,0);
return b;
}
 static LocalIps(){return [Net.code||Net.status];}
 constructor(){super();this.Background=Theme.Felt;
this.Width=1440;
this.Height=860;
let t=Theme.Text(Session.Single?"單機對戰":"等候室",54,Theme.Paper,true);
t.FontFamily=Theme.Kai;
Theme.At(t,80,32,this);
Theme.At(this.rows,80,124,this);
Theme.At(this.right,910,14,this);
if(Session.LastLog!=null){Theme.At(Theme.Button("上一局紀錄",(()=>{
let p=null;
p=new HistoryPage(Session.LastLog,(()=>this.Children.Remove(p)));
this.Children.Add(p);
}),null,17,150,42),690,62,this);}
this.chat=new ChatPanel(false);
this.chat.Wide(760);
Theme.At(this.chat,80,600,this);
for(let c of $it(Session.Talk)){this.chat.Show(c);}}
}
$lazy(LobbyPage,{
 Levels:()=>["簡單","普通","困難","瘋狂"]});
class Settings{
 static TextChanged=null;
 static SetText(k){
Settings.TextScale=$T.Round(k,2);
if(Settings.TextChanged!=null){Settings.TextChanged();}
}
 static KeepLobby(now){
if($T.String_Join(",",now)===$T.String_Join(",",Settings.Lobby)){return;}
Settings.Lobby=now;
Settings.Save();
}
 static Aspect=0;
 static LogRole=false;
 static SetLog(on){
Settings.LogRole=on;
if(Settings.TextChanged!=null){Settings.TextChanged();}
}
 static ChatSide=false;
 static get Folder(){
return IOPath.Combine(Environment.GetFolderPath(SpecialFolder.ApplicationData),"SpyGame");
}
 static get FilePath(){
return IOPath.Combine(Settings.Folder,"settings.txt");
}
 static Load(){
try{
Directory.CreateDirectory(Settings.Folder);
if(!File.Exists(Settings.FilePath)){return;}
let d=new Map([]);
for(let l of $it(File.ReadAllLines(Settings.FilePath))){
let i=$T.String_IndexOf(l,"=");
if(i>0){$ds(d,$T.String_Substring(l,0,i),$T.String_Substring(l,i+1));}
}
let s;
let x;
let n;
if($C.tryGet(d,"Name",{get v(){return s;},set v($){s=$;}},null)&&$T.String_Trim(s).length>0){Settings.Name=s;}
if($C.tryGet(d,"LastIp",{get v(){return s;},set v($){s=$;}},null)){Settings.LastIp=s;}
if($C.tryGet(d,"Port",{get v(){return s;},set v($){s=$;}},null)&&$T.Int32_TryParse(s,{get v(){return n;},set v($){n=$;}})&&n>0&&n<65536){Settings.Port=n;}
if($C.tryGet(d,"Volume",{get v(){return s;},set v($){s=$;}},null)&&$T.Double_TryParse(s,NumberStyles.Float,Settings.C,{get v(){return x;},set v($){x=$;}})){Settings.Volume=Math.max(0,Math.min(1,x));}
if($C.tryGet(d,"Speed",{get v(){return s;},set v($){s=$;}},null)&&$T.Double_TryParse(s,NumberStyles.Float,Settings.C,{get v(){return x;},set v($){x=$;}})){Settings.Speed=Math.max(0.5,Math.min(3,x));}
if($C.tryGet(d,"TextScale",{get v(){return s;},set v($){s=$;}},null)&&$T.Double_TryParse(s,NumberStyles.Float,Settings.C,{get v(){return x;},set v($){x=$;}})){Settings.TextScale=Math.max(0.85,Math.min(1.5,x));}
if($C.tryGet(d,"Aspect",{get v(){return s;},set v($){s=$;}},null)&&$T.Int32_TryParse(s,{get v(){return n;},set v($){n=$;}})&&n>=0&&n<4){Settings.Aspect=n;}
if($C.tryGet(d,"UiSize",{get v(){return s;},set v($){s=$;}},null)&&$T.Int32_TryParse(s,{get v(){return n;},set v($){n=$;}})&&n>=0&&n<3){Settings.UiSize=n;}
if($C.tryGet(d,"AutoSkip",{get v(){return s;},set v($){s=$;}},null)){Settings.AutoSkip=s!=="0";}
if($C.tryGet(d,"SeenNews",{get v(){return s;},set v($){s=$;}},null)){Settings.SeenNews=s;}
if($C.tryGet(d,"ChatSide",{get v(){return s;},set v($){s=$;}},null)){Settings.ChatSide=s==="1";}
if($C.tryGet(d,"LogRole",{get v(){return s;},set v($){s=$;}},null)){Settings.LogRole=s==="1";}
if($C.tryGet(d,"Lobby",{get v(){return s;},set v($){s=$;}},null)){
let l=$L.ToArray($L.Select($T.String_Split(s,[","]),((q)=>{
let k;
return $T.Int32_TryParse(q,{get v(){return k;},set v($){k=$;}})?k:0;
})));
if(l.length===7){l=$L.ToArray($L.Concat(l,[2]));}
if(l.length===8){l=$L.ToArray($L.Concat(l,[0]));}
if(l.length===Settings.Lobby.length&&l[0]>=0&&l[0]<Variant.All.length){Settings.Lobby=l;}
}
}catch($e){{}}
}
 static Save(){
try{
File.WriteAllLines(Settings.FilePath,["Name="+$s(Settings.Name),"SeenNews="+$s(Settings.SeenNews),"LogRole="+(Settings.LogRole?1:0),"ChatSide="+(Settings.ChatSide?1:0),"Aspect="+Settings.Aspect,"UiSize="+Settings.UiSize,"LastIp="+$s(Settings.LastIp),"Port="+Settings.Port,"Volume="+$s($T.Double_ToString(Settings.Volume,Settings.C)),"Speed="+$s($T.Double_ToString(Settings.Speed,Settings.C)),"TextScale="+$s($T.Double_ToString(Settings.TextScale,Settings.C)),"AutoSkip="+$s((Settings.AutoSkip?"1":"0")),"Lobby="+$s($T.String_Join(",",Settings.Lobby))]);
}catch($e){{}}
}
}
$lazy(Settings,{
 Name:()=>"玩家",
 LastIp:()=>"",
 Port:()=>47800,
 Volume:()=>0.6,
 Speed:()=>1,
 TextScale:()=>1,
 Lobby:()=>[2,0,0,0,0,0,0,2,0],
 UiSize:()=>1,
 SeenNews:()=>"",
 AutoSkip:()=>true,
 C:()=>CultureInfo.InvariantCulture});
class MenuPage_Look{
 X=0;
 Y=0;
 H=0;
 Face=0;
 Turn=true;
}
class Stats{
 static get FilePath(){
return IOPath.Combine(Settings.Folder,"stats.txt");
}
 static Of(r){
let x;
if(!$C.tryGet(Stats.all,r,{get v(){return x;},set v($){x=$;}},null)){$ds(Stats.all,r,x=new Stats_Record1());}
return x;
}
 static Load(){
Stats.all.clear();
try{
if(!File.Exists(Stats.FilePath)){return;}
for(let line of $it(File.ReadAllLines(Stats.FilePath))){
let f=$T.String_Split(line,["|"]);
let r;
let n;
if(f.length<3||!$T.Enum_TryParse(f[0],{get v(){return r;},set v($){r=$;}},Role)||!$T.Int32_TryParse(f[1],{get v(){return n;},set v($){n=$;}})){continue;}
let x=Stats.Of(r);
x.Used=n;
for(let w of $it($T.String_Split(f[2],[","]))){
let i=$T.String_IndexOf(w,"="),k;
if(i>0&&$T.Int32_TryParse($T.String_Substring(w,i+1),{get v(){return k;},set v($){k=$;}})){$ds(x.Ways,$T.String_Substring(w,0,i),k);}
}
}
}catch($e){{let ex=$e;App.Log(ex);}}
}
 static Record(e,v){
let r=v.Seats[v.Me].Role;
if(r===Role.None){return;}
Stats.Load();
let x=Stats.Of(r);
x.Used++;
let way=e.Ways==null?WinWay.None:e.Ways[v.Me];
if(way!==WinWay.None){
let k=$en(Faction,e.Factions[v.Me])+"."+$en(WinWay,way);
let n;
$C.tryGet(x.Ways,k,{get v(){return n;},set v($){n=$;}},0);
$ds(x.Ways,k,n+1);
}
try{
let tmp=$s(Stats.FilePath)+".tmp";
File.WriteAllLines(tmp,$L.Select($L.Where(Stats.all,((a)=>a.Value.Used>0)),((a)=>$en(Role,a.Key)+"|"+a.Value.Used+"|"+$s($T.String_Join(",",$L.Select(a.Value.Ways,((w)=>$s(w.Key)+"="+w.Value)))))));
File.Copy(tmp,Stats.FilePath,true);
File.Delete(tmp);
}catch($e){{let ex=$e;App.Log(ex);}}
}
}
$lazy(Stats,{
 all:()=>new Map([])});
class Stats_Record1{
 Used=0;
 Ways=new Map([]);
 get Wins(){
return $L.Sum([...this.Ways.values()]);
}
 get Rate(){
return this.Used===0?"—":$s($T.Round(100*this.Wins/this.Used))+"%";
}
 Count(f,w){
return $L.Sum($L.Where(this.Ways,((x)=>$L.Any(w,((k)=>f==null?$T.String_EndsWith(x.Key,"."+$en(WinWay,k)):x.Key===$en(Faction,f)+"."+$en(WinWay,k))))),((x)=>x.Value));
}
}
class Theme{
 static B(hex){
let b=new SolidColorBrush(ColorConverter.ConvertFromString(hex));
b.Freeze();
return b;
}
 static Of(c){
return c===CardColor.Red?Theme.Red:c===CardColor.Blue?Theme.Blue:Theme.Black;
}
 static Glow(c){
return c===CardColor.Red?Theme.B("#FF6B70"):c===CardColor.Blue?Theme.B("#6FB1FF"):Theme.B("#C9CDD6");
}
 static Of$1(c){
if(!c.Mixed){return Theme.Of(c.Color);}
let a=(Theme.Of(c.Color)).Color,k=(Theme.Black).Color;
let b=new LinearGradientBrush($init(new GradientStopCollection(),$o1=>{$o1.Add(new GradientStop(a,0));$o1.Add(new GradientStop(a,0.49));$o1.Add(new GradientStop(k,0.51));$o1.Add(new GradientStop(k,1));}),new Point(0,0),new Point(1,1));
b.Freeze();
return b;
}
 static Glow$1(c){
return Theme.Glow(c.Color);
}
 static Of$2(f){
return f===Faction.Lurker?Theme.Red:f===Faction.Bureau?Theme.Blue:f===Faction.Bystander?Theme.GreenDark:Theme.Black;
}
 static Word(f){
return f===Faction.Lurker?Theme.WordRed:f===Faction.Bureau?Theme.WordBlue:f===Faction.Bystander?Theme.WordGreen:Theme.Paper;
}
 static Text(s,size,color=null,bold=false){
let t=Theme.Plain(s,size,color,bold);
if(color!==Theme.InkText){Theme.Colour(t,s);}
return t;
}
 static Plain(s,size,color=null,bold=false){
return $init(new TextBlock(),$o1=>{$o1.Text=s;$o1.FontSize=size;$o1.Foreground=(color??Theme.Paper);$o1.FontWeight=bold?FontWeights.Bold:FontWeights.Normal;$o1.FontFamily=Theme.Font;$o1.TextWrapping=TextWrapping.Wrap;});
}
 static WordAt(s,i){
for(let k=0;k<Theme.FactionWords.length;k++){if(i+Theme.FactionWords[k].length<=s.length&&$T.String_Substring(s,i,Theme.FactionWords[k].length)===Theme.FactionWords[k]&&!(k===0&&i+4<=s.length&&$T.String_Substring(s,i,4)==="潛伏角色")){return k;}}
return (-1);
}
 static Colour(t,s){
let any=false;
if(s!=null){for(let w of $it(Theme.FactionWords)){if($T.String_Contains(s,w)){any=true;}}}
if(any){
t.Inlines.Clear();
Theme.Add(t,s);
}
}
 static Add(t,s){
let last=0;
for(let i=0;i<s.length;){
let k=Theme.WordAt(s,i);
if(k<0){
i++;
continue;
}
if(i>last){t.Inlines.Add(new Run($T.String_Substring(s,last,i-last)));}
t.Inlines.Add($init(new Run(Theme.FactionWords[k]),$o1=>{$o1.Foreground=Theme.Word(k===0?Faction.Lurker:k===1?Faction.Bureau:Faction.Bystander);}));
i+=Theme.FactionWords[k].length;
last=i;
}
if(last<s.length){t.Inlines.Add(new Run($T.String_Substring(s,last)));}
}
 static Center(t,width){
t.TextAlignment=TextAlignment.Center;
t.HorizontalAlignment=HorizontalAlignment.Center;
return $init(new Border(),$o1=>{$o1.Width=width;$o1.Child=t;});
}
 static Button(s,click,bg=null,size=18,width=NaN,height=44){
let t=bg==null||bg===Theme.PanelHi?Theme.Text(s,size,Theme.Paper,true):Theme.Plain(s,size,Theme.Paper,true);
t.HorizontalAlignment=HorizontalAlignment.Center;
t.VerticalAlignment=VerticalAlignment.Center;
t.TextWrapping=TextWrapping.NoWrap;
let normal=(bg??Theme.PanelHi);
let b=$init(new Border(),$o1=>{$o1.Child=t;$o1.Background=normal;$o1.CornerRadius=new CornerRadius(6);$o1.Height=height;$o1.Width=width;$o1.Padding=new Thickness(width<110?4:18,0,width<110?4:18,0);$o1.Cursor=Cursors.Hand;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1);});
$ev(b,"MouseEnter",((o,e)=>b.BorderBrush=Theme.Brass));
$ev(b,"MouseLeave",((o,e)=>b.BorderBrush=Theme.Line));
$ev(b,"MouseLeftButtonUp",((o,e)=>{
e.Handled=true;
Sound.Play("按鈕");
click();
}));
return b;
}
 static At(e,x,y,parent=null){
Canvas.SetLeft(e,x);
Canvas.SetTop(e,y);
if(parent!=null){parent.Children.Add(e);}
return e;
}
}
$lazy(Theme,{
 Font:()=>new FontFamily("Microsoft JhengHei UI, Microsoft JhengHei, Segoe UI"),
 Kai:()=>new FontFamily("DFKai-SB, Microsoft JhengHei"),
 Mono:()=>new FontFamily("Consolas, Courier New"),
 Ink:()=>Theme.B("#0E141A"),
 Felt:()=>Theme.B("#17262B"),
 Panel:()=>Theme.B("#1E2F35"),
 PanelHi:()=>Theme.B("#2B434B"),
 Line:()=>Theme.B("#3C5862"),
 Paper:()=>Theme.B("#EFE6D2"),
 Dim:()=>Theme.B("#9DB0B3"),
 Brass:()=>Theme.B("#D3A94F"),
 BrassDark:()=>Theme.B("#8A6A2C"),
 InkText:()=>Theme.B("#23201A"),
 Red:()=>Theme.B("#B8323A"),
 Blue:()=>Theme.B("#2B62A8"),
 Black:()=>Theme.B("#2A2D33"),
 Good:()=>Theme.B("#4FA878"),
 Bad:()=>Theme.B("#D8555B"),
 WordRed:()=>Theme.B("#FF6B70"),
 WordBlue:()=>Theme.B("#6FB1FF"),
 WordGreen:()=>Theme.B("#5FD08A"),
 GreenDark:()=>Theme.B("#2C7A4B"),
 FactionWords:()=>["潛伏","軍情","醬油"]});
class GamePage_BrokenCard{
 static W=240;
 static H=360;
 Root=$init(new Canvas(),$o1=>{$o1.Width=240;$o1.Height=360;});
 pieces=[];
 hair=[];
 static Dist(a,b){
return Math.sqrt((a.X-b.X)*(a.X-b.X)+(a.Y-b.Y)*(a.Y-b.Y));
}
 static Cut(poly,s,o){
let l=[];
let nx=o.X-s.X,ny=o.Y-s.Y,mid=(o.X*o.X+o.Y*o.Y-s.X*s.X-s.Y*s.Y)/2;
let side=((q)=>q.X*nx+q.Y*ny-mid);
for(let i=0;i<poly.length;i++){
let a=poly[i],b=poly[(i+1)%poly.length];
let u=side(a),v=side(b);
if(u<=0){l.push(a);}
if(u<0&&v>0||u>0&&v<0){
let k=u/(u-v);
l.push(new Point(a.X+(b.X-a.X)*k,a.Y+(b.Y-a.Y)*k));
}
}
return l;
}
 static Rough(poly){
let sb=new StringBuilder();
let f=((x)=>$T.Double_ToString(x,"0.0",CultureInfo.InvariantCulture));
for(let i=0;i<poly.length;i++){
let a=poly[i],b=poly[(i+1)%poly.length];
sb.Append(i===0?"M":" L").Append(f(a.X)).Append(",").Append(f(a.Y));
let len=GamePage_BrokenCard.Dist(a,b);
let rim=a.X<0.5&&b.X<0.5||a.Y<0.5&&b.Y<0.5||a.X>239.5&&b.X>239.5||a.Y>359.5&&b.Y>359.5;
if(rim||len<14){continue;}
let flip=a.X>b.X;
let p=flip?b:a,q=flip?a:b;
let n=Math.max(2,Math.trunc($T.Round(len/15)));
let mids=[];
for(let k=1;k<n;k++){
let r=Math.sin($T.Round(p.X+q.X)*1.7+$T.Round(p.Y+q.Y)*2.3+k*4.1)*Math.min(4.2,len*0.07),u=k/n;
mids.push(new Point(p.X+(q.X-p.X)*u-(q.Y-p.Y)/len*r,p.Y+(q.Y-p.Y)*u+(q.X-p.X)/len*r));
}
for(let m of $it(flip?$L.Reverse(mids):mids)){sb.Append(" L").Append(f(m.X)).Append(",").Append(f(m.Y));}
}
return sb.Append("Z").ToString();
}
 Pose(since,burst){
for(let h of $it(this.hair)){h.Key.Opacity=burst>0?0:0.8*Math.max(0,Math.min(1,(since-h.Value*0.9)/60));}
for(let g of $it(this.pieces)){
let a=Math.max(0,Math.min(1,(since-g.Far*1.1)/120)),q=Math.max(0,burst);
a=1-(1-a)*(1-a);
for(let l of $it(g.Edge)){l.Opacity=a;}
g.Move.X=g.Dx*a+(g.C.X-120)*(2+2*g.Seed)*q;
g.Move.Y=g.Dy*a+((g.C.Y-180)*(1+g.Seed)-160)*q+620*q*q;
g.Turn.Angle=g.Spin*a+(g.Seed-0.5)*520*q;
g.E.Opacity=1-q*q;
}
}
 constructor(card,hits,rnd){let hit=$L.ToList($L.Select(hits,((q)=>new Point(q.X+120,q.Y+180))));
let seeds=[];
for(let q of $it(hit)){
let m=8;
let a0=rnd.NextDouble()*6;
for(let i=0;i<8;i++){
let a=a0+(i+(rnd.NextDouble()-0.5)*0.55)*3.1415926535897931*2/8;
for(let r of $it([12,38,82,142])){
let b=r*(0.72+rnd.NextDouble()*0.56),a1=a+(rnd.NextDouble()-0.5)*0.14;
seeds.push(new Point(q.X+Math.cos(a1)*b,q.Y+Math.sin(a1)*b));
}
}
}
for(let i=0;i<6;i++){seeds.push(new Point(rnd.NextDouble()*240,rnd.NextDouble()*360*0.42));}
seeds=$L.ToList($L.Where(seeds,((q)=>q.X>4&&q.X<236&&q.Y>4&&q.Y<356)));
for(let s of $it(seeds)){
let poly=[new Point(0,0),new Point(240,0),new Point(240,360),new Point(0,360)];
for(let o of $it(seeds)){if(o.X!==s.X||o.Y!==s.Y){poly=GamePage_BrokenCard.Cut(poly,s,o);}}
if(poly.length<3){continue;}
let d=GamePage_BrokenCard.Rough(poly);
let mid=new Point($L.Average(poly,((q)=>q.X)),$L.Average(poly,((q)=>q.Y)));
let near=$L.First($L.OrderBy(hit,((q)=>GamePage_BrokenCard.Dist(q,mid))));
let far=GamePage_BrokenCard.Dist(near,mid),close=Math.exp(-(far)/55),len=Math.max(1,far);
let g=$init(new BrokenCard_Piece(),$o1=>{$o1.E=$init(new Canvas(),$o2=>{$o2.Width=240;$o2.Height=360;});$o1.C=mid;$o1.Far=far;$o1.Seed=rnd.NextDouble();$o1.Spin=(rnd.NextDouble()-0.5)*(2+9*close);});
g.Dx=(mid.X-near.X)/len*(1.2+5*close)+(rnd.NextDouble()-0.5)*2;
g.Dy=(mid.Y-near.Y)/len*(1.2+5*close)+(rnd.NextDouble()-0.5)*2;
let im=card();
im.Clip=Geometry.Parse(d);
g.E.Children.Add(im);
g.E.Children.Add($init(new Path(),$o1=>{$o1.Data=Geometry.Parse(d);$o1.Fill=new SolidColorBrush(Color.FromArgb(Math.trunc((20+120*close+30*rnd.NextDouble())),0,0,0));}));
let edge=$init(new Canvas(),$o1=>{$o1.Width=240;$o1.Height=360;$o1.Clip=new RectangleGeometry(new Rect(0,0,240,360),14,14);});
for(let k of $it([({X:1.1,Y:1.3,C:"#8CFFFFFF",T:1.1}),({X:0,Y:0,C:"#E6060708",T:1.3+1.6*close})])){
let line=$init(new Path(),$o1=>{$o1.Data=Geometry.Parse(d);$o1.Stroke=Theme.B(k.C);$o1.StrokeThickness=k.T;$o1.StrokeLineJoin=PenLineJoin.Round;$o1.Opacity=0;$o1.RenderTransform=new TranslateTransform(k.X,k.Y);});
edge.Children.Add(line);
g.Edge.push(line);
}
g.E.Children.Add(edge);
g.E.RenderTransformOrigin=new Point(mid.X/240,mid.Y/360);
g.E.RenderTransform=$init(new TransformGroup(),$o1=>{{let $p2=$o1.Children;$p2.Add(g.Turn);$p2.Add(g.Move);}});
this.Root.Children.Add(g.E);
this.pieces.push(g);
}
let web=$init(new Canvas(),$o1=>{$o1.Width=240;$o1.Height=360;$o1.Clip=new RectangleGeometry(new Rect(0,0,240,360),14,14);});
this.Root.Children.Add(web);
for(let q of $it(hit)){for(let i=0;i<9;i++){
let a=(i+rnd.NextDouble())*3.1415926535897931*2/9,x=q.X,y=q.Y,len=45+rnd.NextDouble()*95;
let n=7;
for(let k=0;k<n;k++){
let a1=a+(rnd.NextDouble()-0.5)*0.9,step=len/n,x1=x+Math.cos(a1)*step,y1=y+Math.sin(a1)*step;
let l=$init(new Line(),$o1=>{$o1.X1=x;$o1.Y1=y;$o1.X2=x1;$o1.Y2=y1;$o1.Stroke=Theme.B(i%3===0?"#B0060708":"#A0F4F8FF");$o1.StrokeThickness=1.3*(1-0.75*k/n);$o1.StrokeStartLineCap=PenLineCap.Round;$o1.StrokeEndLineCap=PenLineCap.Round;$o1.Opacity=0;});
web.Children.Add(l);
this.hair.push(({Key:l,Value:k*step}));
x=x1;
y=y1;
}
}}}
}
class BrokenCard_Piece{
 E=null;
 Move=new TranslateTransform();
 Turn=new RotateTransform();
 C=new Point(0,0);
 Far=0;
 Dx=0;
 Dy=0;
 Spin=0;
 Seed=0;
 Edge=[];
}

Object.assign($types,{AiBrain,Card,Names,Deck,Emotes,GameOverException,PlayerState,Engine,Engine_Item,Engine_Transit,GameVersion,ProbeRecord,GameEvent,Option,Ask,Answer,SeatView,TransitView,StackView,PlayerView,LobbySeat,Msg,Wire,LocalLink,RemoteLink,RoleInfo,Roles,Variant,Room,Room_Seat,Room_In,Room_Stopped,Room_Reply,Anim,Anim_T,App,View,MainWindow,BurnData,CardArt,ChatLine,ChatPanel,CodexPage,GamePage,GamePage_Sprite,UiExt,HelpPage,HelpPage_Info,HelpPage_Shot,LogLine,GameLog,HistoryPage,GamePage_Shard,GamePage_Bit,Update,NewsPage,Session,MenuPage,LobbyPage,Settings,MenuPage_Look,Stats,Stats_Record1,Theme,GamePage_BrokenCard,BrokenCard_Piece});
// ---------- 網頁版專用的調整 ----------
Wire.ToLine = m => JSON.stringify(m, (k, v) => k === 'Seen' ? undefined : v);      // Seen 只有房主端知道，不傳給玩家
Wire.FromLine = s => $hydrate(Msg, JSON.parse(s));
Deck.Load = p => Deck.Parse(DECKS[p.split('/').pop()], p.split('/').pop());
// 全螢幕；改設定後重新計算大小。iPhone 的瀏覽器不支援網頁全螢幕，只提示一下。
MainWindow.prototype.ToggleFull = function () {
    const d = document, r = d.documentElement, on = d.fullscreenElement || d.webkitFullscreenElement; if (on) { (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; }
    const go = r.requestFullscreen || r.webkitRequestFullscreen; if (!go) { $toast('這個瀏覽器不支援全螢幕，可以把網頁「加入主畫面」再開啟'); return; }
    Promise.resolve(go.call(r)).then(() => { try { screen.orientation.lock('landscape').catch(() => { }); } catch (_) { } }).catch(() => { });
};
MainWindow.prototype.Again = function () { this.$fit(); };
// 加入房間時把房號留在網址，離開時清掉
{ const join = Session.Join, leave = Session.Leave; Session.Join = (ip, ...a) => { join.call(Session, ip, ...a); Net.mark(ip.trim().toUpperCase()); }; Session.Leave = () => { leave.call(Session); Net.mark(''); }; }
// 觸控裝置：聊天改在畫面上方輸入，才不會被鍵盤蓋住
{ const show = ChatPanel.prototype.Lay; ChatPanel.prototype.Lay = function () { show.call(this); const e = this.box.el; if (e.$touch || !$touch()) return; e.$touch = true; e.readOnly = true; e.addEventListener('click', () => $entry('聊天室', '', Room.ChatLength, '送出', s => { if (s) Session.Send(Object.assign(new Msg(), { Kind: 'chat', Text: s })); })); }; }
/** 所有圖片先載入、先解碼並留著，第一次用到時才不會閃過一片空白。 */
const $pics = [];
/** 點開邀請連結：沒取過名字的人先輸入名字，其他人直接進房。 */
const $invited = room => {
    const go = name => { Settings.Name = name; Settings.LastIp = room; const p = new MenuPage(null); p.ip.Text = room; App.Win.Show(p); p.Join(); };
    if (Settings.Name && Settings.Name !== '玩家') go(Settings.Name);
    else $entry(`你受邀加入房間 ${room}，請輸入你的名字`, '', 8, '加入', s => { if (s) go(s); else { Net.mark(''); } });
};
(() => {
    const room = (new URLSearchParams(location.search).get('room') || '').trim().toUpperCase().slice(0, 12);
    App.Main(); globalThis.SpyGame = { Session, Settings, App, GameVersion, Net };
    addEventListener('pagehide', () => { Net.closing = true; Settings.Save(); for (const p of $peers) p.destroy(); });      // 關閉分頁時立刻斷線，對方不必等心跳逾時
    addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
    addEventListener('beforeunload', e => { if (Session.Game || Session.Lobby && !Session.Single) { e.preventDefault(); e.returnValue = ''; } });
    addEventListener('contextmenu', e => { if (!(e.target instanceof HTMLInputElement)) e.preventDefault(); });
    for (const f of IMAGES) { const i = new window.Image(); i.src = $asset('Images/' + f); i.decode().catch(() => { }); $pics.push(i); }
    if (location.protocol !== 'file:') setTimeout(() => Sound.Ready([]), 800);
    const b = document.getElementById('load'); if (b) b.remove();
    if (room) $invited(room);
})();


})();
