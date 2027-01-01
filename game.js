// 諜戰情報 網頁版 v2.9
(()=>{'use strict';
const IMAGES=new Set(["情報卡_公開文件.jpg","情報卡_博弈.jpg","情報卡_增援.jpg","情報卡_截獲.jpg","情報卡_權衡.jpg","情報卡_燒毀.jpg","情報卡_真偽莫辨.jpg","情報卡_破譯.jpg","情報卡_試探.jpg","情報卡_調包.jpg","情報卡_調虎離山.jpg","情報卡_識破.jpg","情報卡_轉移.jpg","情報卡_退回.jpg","情報卡_鎖定.jpg","角色_六姐.jpg","角色_刀鋒.jpg","角色_大美女.jpg","角色_小白.jpg","角色_小馬哥.jpg","角色_峨眉峰.jpg","角色_怪盜九九.jpg","角色_情報處長.jpg","角色_戴笠.jpg","角色_柒佰.jpg","角色_浮萍.jpg","角色_福爾摩斯.jpg","角色_禮服蒙面人.jpg","角色_老槍.jpg","角色_老金.jpg","角色_老鬼.jpg","角色_職業殺手.jpg","角色_致命香水.jpg","角色_蝮蛇.jpg","角色_譯電員.jpg","角色_貝雷帽.jpg","角色_鋼鐵特工K.jpg","角色_閃靈.jpg","角色_黃雀.jpg","角色_黑玫瑰.jpg"]),SOUNDS=new Set(["交牌","倒數","傳出密電","傳出文本","傳出直達","傳到下家","出牌","勝利","勝利_一同獲勝","勝利_全員殲滅","勝利_同時任務","勝利_撲咬","勝利_斬擊","勝利_最後倖存","勝利_槍響","勝利_機密任務","勝利_殲滅敵方","勝利_熄燈","勝利_碎裂","勝利_蝮蛇","回合開始","失效","截獲","技能_亮劍","技能_偷天","技能_偷龍轉鳳","技能_先機","技能_合謀","技能_嗜血","技能_城府","技能_就計","技能_彈藥無限","技能_後著","技能_愛情","技能_截上截","技能_拷問","技能_掩護","技能_換日","技能_揭露","技能_搜取","技能_收買","技能_攻守兼備","技能_敏銳","技能_救美","技能_棄卒保帥","技能_洞悉","技能_潛藏伏擊","技能_狙擊","技能_真相","技能_笑裡藏刀","技能_精明","技能_聯動","技能_聲東擊西","技能_臨危受命","技能_英雄","技能_英雄本色","技能_血染玫瑰","技能_計中計","技能_警覺","技能_速譯","技能_連擊","技能_運籌帷幄","技能_遺志","技能_釜底抽薪","技能_限定","技能_陰謀","技能_陽謀","技能_隔牆有耳","技能_預謀","技能_風度","技能_黃雀在後","抽牌","拒收","按鈕","接收_紅","接收_藍","接收_黑","換牌","救援","棄牌","檔案打開","檔案滑入","檔案蓋章","死亡","洗牌","燒毀","真偽莫辨","破譯","翻開角色","翻開身份","蓋伏角色","試探","試探_宣稱","語音_六姐_你好","語音_六姐_再見","語音_六姐_對不起","語音_六姐_生氣","語音_六姐_謝謝","語音_刀鋒_你好","語音_刀鋒_再見","語音_刀鋒_對不起","語音_刀鋒_生氣","語音_刀鋒_謝謝","語音_大美女_你好","語音_大美女_再見","語音_大美女_對不起","語音_大美女_生氣","語音_大美女_謝謝","語音_小白_你好","語音_小白_再見","語音_小白_對不起","語音_小白_生氣","語音_小白_謝謝","語音_小馬哥_你好","語音_小馬哥_再見","語音_小馬哥_對不起","語音_小馬哥_生氣","語音_小馬哥_謝謝","語音_峨眉峰_你好","語音_峨眉峰_再見","語音_峨眉峰_對不起","語音_峨眉峰_生氣","語音_峨眉峰_謝謝","語音_怪盜九九_你好","語音_怪盜九九_再見","語音_怪盜九九_對不起","語音_怪盜九九_生氣","語音_怪盜九九_謝謝","語音_情報處長_你好","語音_情報處長_再見","語音_情報處長_對不起","語音_情報處長_生氣","語音_情報處長_謝謝","語音_戴笠_你好","語音_戴笠_再見","語音_戴笠_對不起","語音_戴笠_生氣","語音_戴笠_謝謝","語音_柒佰_你好","語音_柒佰_再見","語音_柒佰_對不起","語音_柒佰_生氣","語音_柒佰_謝謝","語音_浮萍_你好","語音_浮萍_再見","語音_浮萍_對不起","語音_浮萍_生氣","語音_浮萍_謝謝","語音_神秘人_你好","語音_神秘人_再見","語音_神秘人_對不起","語音_神秘人_生氣","語音_神秘人_謝謝","語音_福爾摩斯_你好","語音_福爾摩斯_再見","語音_福爾摩斯_對不起","語音_福爾摩斯_生氣","語音_福爾摩斯_謝謝","語音_禮服蒙面人_你好","語音_禮服蒙面人_再見","語音_禮服蒙面人_對不起","語音_禮服蒙面人_生氣","語音_禮服蒙面人_謝謝","語音_老槍_你好","語音_老槍_再見","語音_老槍_對不起","語音_老槍_生氣","語音_老槍_謝謝","語音_老金_你好","語音_老金_再見","語音_老金_對不起","語音_老金_生氣","語音_老金_謝謝","語音_老鬼_你好","語音_老鬼_再見","語音_老鬼_對不起","語音_老鬼_生氣","語音_老鬼_謝謝","語音_職業殺手_你好","語音_職業殺手_再見","語音_職業殺手_對不起","語音_職業殺手_生氣","語音_職業殺手_謝謝","語音_致命香水_你好","語音_致命香水_再見","語音_致命香水_對不起","語音_致命香水_生氣","語音_致命香水_謝謝","語音_蝮蛇_你好","語音_蝮蛇_再見","語音_蝮蛇_對不起","語音_蝮蛇_生氣","語音_蝮蛇_謝謝","語音_譯電員_你好","語音_譯電員_再見","語音_譯電員_對不起","語音_譯電員_生氣","語音_譯電員_謝謝","語音_貝雷帽_你好","語音_貝雷帽_再見","語音_貝雷帽_對不起","語音_貝雷帽_生氣","語音_貝雷帽_謝謝","語音_鋼鐵特工K_你好","語音_鋼鐵特工K_再見","語音_鋼鐵特工K_對不起","語音_鋼鐵特工K_生氣","語音_鋼鐵特工K_謝謝","語音_閃靈_你好","語音_閃靈_再見","語音_閃靈_對不起","語音_閃靈_生氣","語音_閃靈_謝謝","語音_黃雀_你好","語音_黃雀_再見","語音_黃雀_對不起","語音_黃雀_生氣","語音_黃雀_謝謝","語音_黑玫瑰_你好","語音_黑玫瑰_再見","語音_黑玫瑰_對不起","語音_黑玫瑰_生氣","語音_黑玫瑰_謝謝","調虎離山","識破","輪到你","輸掉","退回","遊戲結束","重骰","鎖定","開局","需要回應"]),DECKS={"cards.csv":"功能,顏色,傳遞方式,張數,試探猜測身份,試探猜中效果,試探沒中宣稱\r\n鎖定,紅,密電,8,,,\r\n鎖定,藍,密電,8,,,\r\n鎖定,黑,密電,2,,,\r\n調虎離山,紅,密電,5,,,\r\n調虎離山,藍,密電,5,,,\r\n調虎離山,黑,密電,4,,,\r\n截獲,紅,直達,3,,,\r\n截獲,藍,直達,2,,,\r\n截獲,黑,直達,6,,,\r\n調包,紅,文本,2,,,\r\n調包,藍,文本,3,,,\r\n調包,黑,文本,3,,,\r\n轉移,紅,直達,2,,,\r\n轉移,藍,直達,2,,,\r\n轉移,黑,直達,1,,,\r\n破譯,紅,密電,3,,,\r\n破譯,藍,密電,2,,,\r\n破譯,黑,密電,3,,,\r\n燒毀,紅,直達,2,,,\r\n燒毀,藍,直達,2,,,\r\n燒毀,黑,直達,3,,,\r\n識破,紅,直達,2,,,\r\n識破,藍,直達,3,,,\r\n識破,黑,直達,6,,,\r\n真偽莫辨,紅,文本,1,,,\r\n真偽莫辨,藍,文本,1,,,\r\n博弈,黑,直達,2,,,\r\n權衡,黑,直達,2,,,\r\n增援,紅,密電,1,,,\r\n增援,藍,密電,1,,,\r\n增援,黑,密電,2,,,\r\n公開文件,紅,文本,1,,,\r\n公開文件,藍,文本,1,,,\r\n公開文件,黑,文本,1,,,\r\n試探,紅,密電,1,潛伏戰線,棄1,我是一個好人\r\n試探,藍,密電,1,潛伏戰線,棄1,我是一個好人\r\n試探,黑,密電,1,潛伏戰線,棄1,我是一個好人\r\n試探,紅,密電,1,潛伏戰線,抽2,我是臥底\r\n試探,藍,密電,1,潛伏戰線,抽2,我是臥底\r\n試探,黑,密電,1,潛伏戰線,抽2,我是臥底\r\n試探,紅,密電,1,軍情局,棄1,我是一個好人\r\n試探,藍,密電,1,軍情局,棄1,我是一個好人\r\n試探,黑,密電,1,軍情局,棄1,我是一個好人\r\n試探,紅,密電,1,軍情局,抽2,我是臥底\r\n試探,藍,密電,1,軍情局,抽2,我是臥底\r\n試探,黑,密電,1,軍情局,抽2,我是臥底\r\n試探,紅,密電,1,打醬油的,棄1,我是一個好人\r\n試探,藍,密電,1,打醬油的,棄1,我是一個好人\r\n試探,黑,密電,1,打醬油的,棄1,我是一個好人\r\n試探,紅,密電,1,打醬油的,抽2,我是臥底\r\n試探,藍,密電,1,打醬油的,抽2,我是臥底\r\n試探,黑,密電,1,打醬油的,抽2,我是臥底\r\n","cards_混色.csv":"功能,顏色,傳遞方式,張數,試探猜測身份,試探猜中效果,試探沒中宣稱\r\n鎖定,紅,密電,6,,,\r\n鎖定,藍,密電,6,,,\r\n鎖定,紅黑,密電,3,,,\r\n鎖定,藍黑,密電,3,,,\r\n調虎離山,紅,密電,4,,,\r\n調虎離山,藍,密電,4,,,\r\n調虎離山,黑,密電,2,,,\r\n調虎離山,紅黑,密電,2,,,\r\n調虎離山,藍黑,密電,2,,,\r\n截獲,紅,直達,2,,,\r\n截獲,藍,直達,2,,,\r\n截獲,黑,直達,5,,,\r\n截獲,紅黑,直達,1,,,\r\n截獲,藍黑,直達,1,,,\r\n調包,紅,文本,2,,,\r\n調包,藍,文本,2,,,\r\n調包,黑,文本,2,,,\r\n調包,紅黑,文本,1,,,\r\n調包,藍黑,文本,1,,,\r\n轉移,紅,直達,2,,,\r\n轉移,藍,直達,2,,,\r\n轉移,黑,直達,1,,,\r\n破譯,紅,密電,2,,,\r\n破譯,藍,密電,2,,,\r\n破譯,黑,密電,2,,,\r\n破譯,紅黑,密電,1,,,\r\n破譯,藍黑,密電,1,,,\r\n燒毀,紅,直達,2,,,\r\n燒毀,藍,直達,2,,,\r\n燒毀,黑,直達,3,,,\r\n識破,紅,直達,2,,,\r\n識破,藍,直達,2,,,\r\n識破,黑,直達,5,,,\r\n識破,紅黑,直達,1,,,\r\n識破,藍黑,直達,1,,,\r\n真偽莫辨,紅,文本,1,,,\r\n真偽莫辨,藍,文本,1,,,\r\n博弈,黑,直達,2,,,\r\n權衡,黑,直達,2,,,\r\n增援,紅,密電,1,,,\r\n增援,藍,密電,1,,,\r\n增援,黑,密電,2,,,\r\n公開文件,紅,文本,1,,,\r\n公開文件,藍,文本,1,,,\r\n公開文件,黑,文本,1,,,\r\n試探,紅,密電,1,潛伏戰線,棄1,我是一個好人\r\n試探,藍,密電,1,潛伏戰線,棄1,我是一個好人\r\n試探,黑,密電,1,潛伏戰線,棄1,我是一個好人\r\n試探,紅,密電,1,潛伏戰線,抽2,我是臥底\r\n試探,藍,密電,1,潛伏戰線,抽2,我是臥底\r\n試探,黑,密電,1,潛伏戰線,抽2,我是臥底\r\n試探,紅,密電,1,軍情局,棄1,我是一個好人\r\n試探,藍,密電,1,軍情局,棄1,我是一個好人\r\n試探,黑,密電,1,軍情局,棄1,我是一個好人\r\n試探,紅,密電,1,軍情局,抽2,我是臥底\r\n試探,藍,密電,1,軍情局,抽2,我是臥底\r\n試探,黑,密電,1,軍情局,抽2,我是臥底\r\n試探,紅,密電,1,打醬油的,棄1,我是一個好人\r\n試探,藍,密電,1,打醬油的,棄1,我是一個好人\r\n試探,黑,密電,1,打醬油的,棄1,我是一個好人\r\n試探,紅,密電,1,打醬油的,抽2,我是臥底\r\n試探,藍,密電,1,打醬油的,抽2,我是臥底\r\n試探,黑,密電,1,打醬油的,抽2,我是臥底\r\n"},ASSETV={"Images/情報卡_公開文件.jpg":"bcb441","Images/情報卡_博弈.jpg":"708789","Images/情報卡_增援.jpg":"b637f2","Images/情報卡_截獲.jpg":"1bac5d","Images/情報卡_權衡.jpg":"ec44a7","Images/情報卡_燒毀.jpg":"3ff0f3","Images/情報卡_真偽莫辨.jpg":"eb8f36","Images/情報卡_破譯.jpg":"65eaa5","Images/情報卡_試探.jpg":"87a057","Images/情報卡_調包.jpg":"dd5cce","Images/情報卡_調虎離山.jpg":"cee49f","Images/情報卡_識破.jpg":"8a3c26","Images/情報卡_轉移.jpg":"dce78d","Images/情報卡_退回.jpg":"ffa7ef","Images/情報卡_鎖定.jpg":"47987a","Images/角色_六姐.jpg":"4b944b","Images/角色_刀鋒.jpg":"1b507a","Images/角色_大美女.jpg":"60c87d","Images/角色_小白.jpg":"3c0ec0","Images/角色_小馬哥.jpg":"1567e5","Images/角色_峨眉峰.jpg":"c8bd22","Images/角色_怪盜九九.jpg":"89626f","Images/角色_情報處長.jpg":"a45b71","Images/角色_戴笠.jpg":"9ea30e","Images/角色_柒佰.jpg":"52aacd","Images/角色_浮萍.jpg":"e0f30e","Images/角色_福爾摩斯.jpg":"863734","Images/角色_禮服蒙面人.jpg":"722b39","Images/角色_老槍.jpg":"c7391e","Images/角色_老金.jpg":"7fd1d1","Images/角色_老鬼.jpg":"616b50","Images/角色_職業殺手.jpg":"173fc6","Images/角色_致命香水.jpg":"e44847","Images/角色_蝮蛇.jpg":"ce05e2","Images/角色_譯電員.jpg":"48a92c","Images/角色_貝雷帽.jpg":"4d79cb","Images/角色_鋼鐵特工K.jpg":"fc3d4c","Images/角色_閃靈.jpg":"549185","Images/角色_黃雀.jpg":"39f392","Images/角色_黑玫瑰.jpg":"681c79","Sounds/交牌.mp3":"314ab4","Sounds/倒數.mp3":"b114d9","Sounds/傳出密電.mp3":"a68344","Sounds/傳出文本.mp3":"6dacf9","Sounds/傳出直達.mp3":"09fe14","Sounds/傳到下家.mp3":"a1d4ee","Sounds/出牌.mp3":"c69512","Sounds/勝利.mp3":"d8f2d8","Sounds/勝利_一同獲勝.mp3":"9ab851","Sounds/勝利_全員殲滅.mp3":"62a11a","Sounds/勝利_同時任務.mp3":"45f4da","Sounds/勝利_撲咬.mp3":"56740d","Sounds/勝利_斬擊.mp3":"da9775","Sounds/勝利_最後倖存.mp3":"27863e","Sounds/勝利_槍響.mp3":"305232","Sounds/勝利_機密任務.mp3":"63f594","Sounds/勝利_殲滅敵方.mp3":"061459","Sounds/勝利_熄燈.mp3":"67579f","Sounds/勝利_碎裂.mp3":"67b2e3","Sounds/勝利_蝮蛇.mp3":"a5fbe1","Sounds/回合開始.mp3":"e710be","Sounds/失效.mp3":"713ec1","Sounds/截獲.mp3":"d095cd","Sounds/技能_亮劍.mp3":"959cab","Sounds/技能_偷天.mp3":"55843e","Sounds/技能_偷龍轉鳳.mp3":"4f017a","Sounds/技能_先機.mp3":"45ee41","Sounds/技能_合謀.mp3":"27e06c","Sounds/技能_嗜血.mp3":"72af9d","Sounds/技能_城府.mp3":"869baa","Sounds/技能_就計.mp3":"b09e7d","Sounds/技能_彈藥無限.mp3":"036ec5","Sounds/技能_後著.mp3":"9f14bd","Sounds/技能_愛情.mp3":"139de7","Sounds/技能_截上截.mp3":"425dc2","Sounds/技能_拷問.mp3":"7a8cf6","Sounds/技能_掩護.mp3":"d6d96e","Sounds/技能_換日.mp3":"aa3eec","Sounds/技能_揭露.mp3":"71f40a","Sounds/技能_搜取.mp3":"c36def","Sounds/技能_收買.mp3":"29c15a","Sounds/技能_攻守兼備.mp3":"d42ea8","Sounds/技能_敏銳.mp3":"2261a2","Sounds/技能_救美.mp3":"1de80e","Sounds/技能_棄卒保帥.mp3":"544fd8","Sounds/技能_洞悉.mp3":"580963","Sounds/技能_潛藏伏擊.mp3":"d003b6","Sounds/技能_狙擊.mp3":"0edf14","Sounds/技能_真相.mp3":"5b8d5f","Sounds/技能_笑裡藏刀.mp3":"7eb834","Sounds/技能_精明.mp3":"00a9f0","Sounds/技能_聯動.mp3":"488dea","Sounds/技能_聲東擊西.mp3":"e3a27e","Sounds/技能_臨危受命.mp3":"661e8a","Sounds/技能_英雄.mp3":"fcfd34","Sounds/技能_英雄本色.mp3":"854167","Sounds/技能_血染玫瑰.mp3":"62e239","Sounds/技能_計中計.mp3":"9d80af","Sounds/技能_警覺.mp3":"607292","Sounds/技能_速譯.mp3":"42e338","Sounds/技能_連擊.mp3":"f36d1d","Sounds/技能_運籌帷幄.mp3":"6550f6","Sounds/技能_遺志.mp3":"cd5dd6","Sounds/技能_釜底抽薪.mp3":"cdb69f","Sounds/技能_限定.mp3":"563367","Sounds/技能_陰謀.mp3":"fa5453","Sounds/技能_陽謀.mp3":"d6b680","Sounds/技能_隔牆有耳.mp3":"f30f4a","Sounds/技能_預謀.mp3":"0c50ee","Sounds/技能_風度.mp3":"2de761","Sounds/技能_黃雀在後.mp3":"b34730","Sounds/抽牌.mp3":"4b5d25","Sounds/拒收.mp3":"a712dc","Sounds/按鈕.mp3":"5d71fb","Sounds/接收_紅.mp3":"7205b7","Sounds/接收_藍.mp3":"7f8680","Sounds/接收_黑.mp3":"20dac0","Sounds/換牌.mp3":"7762b3","Sounds/救援.mp3":"6709c0","Sounds/棄牌.mp3":"171690","Sounds/檔案打開.mp3":"69f2f6","Sounds/檔案滑入.mp3":"7ea7d8","Sounds/檔案蓋章.mp3":"2f631e","Sounds/死亡.mp3":"2cacc4","Sounds/洗牌.mp3":"71c2f8","Sounds/燒毀.mp3":"088e31","Sounds/真偽莫辨.mp3":"b255c3","Sounds/破譯.mp3":"fdfece","Sounds/翻開角色.mp3":"f905e7","Sounds/翻開身份.mp3":"ca3fc1","Sounds/蓋伏角色.mp3":"fa7ffb","Sounds/試探.mp3":"df5217","Sounds/試探_宣稱.mp3":"f3cc47","Sounds/語音_六姐_你好.mp3":"3a6e7b","Sounds/語音_六姐_再見.mp3":"511748","Sounds/語音_六姐_對不起.mp3":"8ba1e1","Sounds/語音_六姐_生氣.mp3":"34383c","Sounds/語音_六姐_謝謝.mp3":"357f54","Sounds/語音_刀鋒_你好.mp3":"6cb4dd","Sounds/語音_刀鋒_再見.mp3":"8b5bdc","Sounds/語音_刀鋒_對不起.mp3":"5db44f","Sounds/語音_刀鋒_生氣.mp3":"1e2426","Sounds/語音_刀鋒_謝謝.mp3":"036367","Sounds/語音_大美女_你好.mp3":"0bb8c6","Sounds/語音_大美女_再見.mp3":"0b6a9f","Sounds/語音_大美女_對不起.mp3":"4f95a8","Sounds/語音_大美女_生氣.mp3":"316dd6","Sounds/語音_大美女_謝謝.mp3":"fa3637","Sounds/語音_小白_你好.mp3":"b8d54b","Sounds/語音_小白_再見.mp3":"f24337","Sounds/語音_小白_對不起.mp3":"3b08f6","Sounds/語音_小白_生氣.mp3":"a60ce5","Sounds/語音_小白_謝謝.mp3":"2c39b7","Sounds/語音_小馬哥_你好.mp3":"d31396","Sounds/語音_小馬哥_再見.mp3":"489b41","Sounds/語音_小馬哥_對不起.mp3":"c4988a","Sounds/語音_小馬哥_生氣.mp3":"fed957","Sounds/語音_小馬哥_謝謝.mp3":"bd5815","Sounds/語音_峨眉峰_你好.mp3":"a09427","Sounds/語音_峨眉峰_再見.mp3":"922106","Sounds/語音_峨眉峰_對不起.mp3":"0bca76","Sounds/語音_峨眉峰_生氣.mp3":"b308d0","Sounds/語音_峨眉峰_謝謝.mp3":"03e88e","Sounds/語音_怪盜九九_你好.mp3":"35e108","Sounds/語音_怪盜九九_再見.mp3":"a7ee56","Sounds/語音_怪盜九九_對不起.mp3":"32d366","Sounds/語音_怪盜九九_生氣.mp3":"89e88a","Sounds/語音_怪盜九九_謝謝.mp3":"335890","Sounds/語音_情報處長_你好.mp3":"55d4d1","Sounds/語音_情報處長_再見.mp3":"84104e","Sounds/語音_情報處長_對不起.mp3":"32a7ec","Sounds/語音_情報處長_生氣.mp3":"659bef","Sounds/語音_情報處長_謝謝.mp3":"2707c0","Sounds/語音_戴笠_你好.mp3":"29aa40","Sounds/語音_戴笠_再見.mp3":"9f7379","Sounds/語音_戴笠_對不起.mp3":"d944c2","Sounds/語音_戴笠_生氣.mp3":"90d3c4","Sounds/語音_戴笠_謝謝.mp3":"c3164b","Sounds/語音_柒佰_你好.mp3":"d8bd7c","Sounds/語音_柒佰_再見.mp3":"27908f","Sounds/語音_柒佰_對不起.mp3":"191c58","Sounds/語音_柒佰_生氣.mp3":"4f9c3f","Sounds/語音_柒佰_謝謝.mp3":"74a97f","Sounds/語音_浮萍_你好.mp3":"92f568","Sounds/語音_浮萍_再見.mp3":"fa3bd5","Sounds/語音_浮萍_對不起.mp3":"43bd98","Sounds/語音_浮萍_生氣.mp3":"647e8b","Sounds/語音_浮萍_謝謝.mp3":"be04d0","Sounds/語音_神秘人_你好.mp3":"dec1cc","Sounds/語音_神秘人_再見.mp3":"1df734","Sounds/語音_神秘人_對不起.mp3":"604278","Sounds/語音_神秘人_生氣.mp3":"0e8337","Sounds/語音_神秘人_謝謝.mp3":"506f52","Sounds/語音_福爾摩斯_你好.mp3":"6d0386","Sounds/語音_福爾摩斯_再見.mp3":"a2e9b9","Sounds/語音_福爾摩斯_對不起.mp3":"04b2b5","Sounds/語音_福爾摩斯_生氣.mp3":"7f9924","Sounds/語音_福爾摩斯_謝謝.mp3":"23c650","Sounds/語音_禮服蒙面人_你好.mp3":"bd8d8f","Sounds/語音_禮服蒙面人_再見.mp3":"d6a397","Sounds/語音_禮服蒙面人_對不起.mp3":"be5f8c","Sounds/語音_禮服蒙面人_生氣.mp3":"b78fa7","Sounds/語音_禮服蒙面人_謝謝.mp3":"d2798e","Sounds/語音_老槍_你好.mp3":"729361","Sounds/語音_老槍_再見.mp3":"99e911","Sounds/語音_老槍_對不起.mp3":"265940","Sounds/語音_老槍_生氣.mp3":"720015","Sounds/語音_老槍_謝謝.mp3":"980c0d","Sounds/語音_老金_你好.mp3":"371a45","Sounds/語音_老金_再見.mp3":"497925","Sounds/語音_老金_對不起.mp3":"06cd9d","Sounds/語音_老金_生氣.mp3":"8eeece","Sounds/語音_老金_謝謝.mp3":"25abc7","Sounds/語音_老鬼_你好.mp3":"5fdc0e","Sounds/語音_老鬼_再見.mp3":"a136e5","Sounds/語音_老鬼_對不起.mp3":"3cf528","Sounds/語音_老鬼_生氣.mp3":"e04f32","Sounds/語音_老鬼_謝謝.mp3":"c33052","Sounds/語音_職業殺手_你好.mp3":"dca4ca","Sounds/語音_職業殺手_再見.mp3":"016418","Sounds/語音_職業殺手_對不起.mp3":"fd89fa","Sounds/語音_職業殺手_生氣.mp3":"2eb267","Sounds/語音_職業殺手_謝謝.mp3":"e247fa","Sounds/語音_致命香水_你好.mp3":"0305b7","Sounds/語音_致命香水_再見.mp3":"2c6ed1","Sounds/語音_致命香水_對不起.mp3":"f10bc9","Sounds/語音_致命香水_生氣.mp3":"85fa1c","Sounds/語音_致命香水_謝謝.mp3":"f0c82f","Sounds/語音_蝮蛇_你好.mp3":"f69e02","Sounds/語音_蝮蛇_再見.mp3":"13a9ef","Sounds/語音_蝮蛇_對不起.mp3":"2924df","Sounds/語音_蝮蛇_生氣.mp3":"74b029","Sounds/語音_蝮蛇_謝謝.mp3":"68d111","Sounds/語音_譯電員_你好.mp3":"9996b7","Sounds/語音_譯電員_再見.mp3":"aefd57","Sounds/語音_譯電員_對不起.mp3":"49bdfb","Sounds/語音_譯電員_生氣.mp3":"8474dd","Sounds/語音_譯電員_謝謝.mp3":"6687f3","Sounds/語音_貝雷帽_你好.mp3":"3bccff","Sounds/語音_貝雷帽_再見.mp3":"33e6df","Sounds/語音_貝雷帽_對不起.mp3":"639b98","Sounds/語音_貝雷帽_生氣.mp3":"d83766","Sounds/語音_貝雷帽_謝謝.mp3":"18ee01","Sounds/語音_鋼鐵特工K_你好.mp3":"0a5bc8","Sounds/語音_鋼鐵特工K_再見.mp3":"8b3845","Sounds/語音_鋼鐵特工K_對不起.mp3":"c4b89f","Sounds/語音_鋼鐵特工K_生氣.mp3":"381ecf","Sounds/語音_鋼鐵特工K_謝謝.mp3":"9ecc8a","Sounds/語音_閃靈_你好.mp3":"bc1978","Sounds/語音_閃靈_再見.mp3":"07961a","Sounds/語音_閃靈_對不起.mp3":"d096bf","Sounds/語音_閃靈_生氣.mp3":"f74221","Sounds/語音_閃靈_謝謝.mp3":"d21b72","Sounds/語音_黃雀_你好.mp3":"4e6fe1","Sounds/語音_黃雀_再見.mp3":"021b38","Sounds/語音_黃雀_對不起.mp3":"e8805b","Sounds/語音_黃雀_生氣.mp3":"a030b3","Sounds/語音_黃雀_謝謝.mp3":"46dd40","Sounds/語音_黑玫瑰_你好.mp3":"c613c7","Sounds/語音_黑玫瑰_再見.mp3":"86da47","Sounds/語音_黑玫瑰_對不起.mp3":"0d67d3","Sounds/語音_黑玫瑰_生氣.mp3":"d66bb6","Sounds/語音_黑玫瑰_謝謝.mp3":"49f510","Sounds/調虎離山.mp3":"382984","Sounds/識破.mp3":"6845e2","Sounds/輪到你.mp3":"5be976","Sounds/輸掉.mp3":"2e6525","Sounds/退回.mp3":"eba6d5","Sounds/遊戲結束.mp3":"fc72df","Sounds/重骰.mp3":"a3c771","Sounds/鎖定.mp3":"f154f6","Sounds/開局.mp3":"ab8d8e","Sounds/需要回應.mp3":"d044ce"};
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
const $m = (o, n) => { let m = $bound.get(o); if (!m) $bound.set(o, m = new Map()); let f = m.get(n); if (!f) m.set(n, f = (...a) => o[n](...a)); return f; };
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
    ToArray: s => [...$it(s)], ToList: s => [...$it(s)], Where: (s, f) => $arrOf(s).filter((x, i) => f(x, i))
};
class DateTime { constructor(ms) { this.ms = ms; } static get Now() { return new DateTime(Date.now()); } static get UtcNow() { return new DateTime(Date.now()); } toString() { return new Date(this.ms).toLocaleString(); } }
class TimeSpan { constructor(ms) { this.ms = ms; } get TotalSeconds() { return this.ms / 1000; } get TotalMilliseconds() { return this.ms; } static FromMilliseconds(ms) { return new TimeSpan(ms); } }
const $fmt = (x, f) => { if (typeof f !== 'string') return String(x); const m = /^0(\.(0*)(#*))?$/.exec(f); if (!m) return String(x); const min = (m[2] || '').length, max = min + (m[3] || '').length; let s = x.toFixed(max); while (max > min && s.includes('.') && s.endsWith('0') && s.split('.')[1].length > min) s = s.slice(0, -1); return s.replace(/\.$/, ''); };
const $T = {
    DateTime, Int32: { TryParse(s, o) { const ok = /^\s*[+-]?\d+\s*$/.test(s ?? ''); o.v = ok ? parseInt(s, 10) : 0; return ok; } }, String: String,
    Round(x, d = 0) { const k = 10 ** d, y = x * k, f = Math.floor(y), r = y - f; return (r < 0.5 ? f : r > 0.5 ? f + 1 : f % 2 === 0 ? f : f + 1) / k; },
    Char_IsControl: c => c < ' ' || c >= '\x7f' && c <= '\x9f', Double_ToString: (x, f) => $fmt(x, f), Int32_ToString: x => String(x),
    Double_TryParse(s, a, b, o) { const ok = s != null && s.trim() !== '' && isFinite(s); o.v = ok ? Number(s) : 0; return ok; },
    Int32_TryParse(s, o) { return $T.Int32.TryParse(s, o); },
    Enum_ToObject: (t, i) => i, Enum_TryParse(s, o, E) { const ok = Object.prototype.hasOwnProperty.call(E, s); o.v = ok ? E[s] : 0; return ok; },
    IDisposable: { [Symbol.hasInstance]: x => x != null && typeof x.Dispose === 'function' }, IDisposable_Dispose: x => x.Dispose(),
    String_Contains: (s, x) => s.includes(x), String_EndsWith: (s, x) => s.endsWith(x), String_StartsWith: (s, x) => s.startsWith(x), String_IndexOf: (s, x) => s.indexOf(x), String_IsNullOrEmpty: s => s == null || s === '',
    String_Join: (sep, l) => [...$it(l)].map($s).join(sep), String_Replace: (s, a, b) => s.replaceAll(a, b), String_Split: (s, c) => { const r = [''];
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
class Stopwatch { constructor() { this.t = performance.now(); } static StartNew() { return new Stopwatch(); } get ElapsedMilliseconds() { return Math.floor(performance.now() - this.t); } get Elapsed() { return new TimeSpan(performance.now() - this.t); } }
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
const FontWeights = { Normal: '400', Bold: '700' }, Cursors = { Hand: 'pointer', Help: 'help' }, ScrollBarVisibility = { Auto: 'auto', Hidden: 'hidden' }, PenLineCap = { Round: 'round', Triangle: 'butt', Flat: 'butt' }, PenLineJoin = { Round: 'round', Bevel: 'bevel' };
const BitmapScalingMode = { HighQuality: 1 }, RenderOptions = { SetBitmapScalingMode() { } }, PixelFormats = { Pbgra32: 1 }, BitmapCacheOption = { OnLoad: 1 }, BrushMappingMode = { Absolute: 1, RelativeToBoundingBox: 0 }, WindowStartupLocation = { CenterScreen: 1 };
const Key = { Enter: 'Enter', Escape: 'Escape', Space: ' ' };

class Point { constructor(X, Y) { this.X = X; this.Y = Y; } }
class Vector extends Point { }
class Size { constructor(Width, Height) { this.Width = Width; this.Height = Height; } }
class Rect { constructor(x, y, w, h) { if (x instanceof Size) { w = x.Width; h = x.Height; x = y = 0; } this.X = x; this.Y = y; this.Width = w; this.Height = h; } }
class Thickness { constructor(l, t, r, b) { if (t === undefined) t = r = b = l; this.l = l; this.t = t; this.r = r; this.b = b; } css() { return `${this.t}px ${this.r}px ${this.b}px ${this.l}px`; } }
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
    constructor(a, b, c, d) { super(); this.StartPoint = new Point(0, 0); this.EndPoint = new Point(1, 1); if (a instanceof GradientStopCollection) { this.GradientStops = a; this.StartPoint = b; this.EndPoint = c; } else if (a) { this.GradientStops.Add(new GradientStop(a, 0)); this.GradientStops.Add(new GradientStop(b, 1)); this.StartPoint = c; this.EndPoint = d; } }
    css() { const s = this.StartPoint, e = this.EndPoint, dx = e.X - s.X, dy = e.Y - s.Y;
        if (dx && dy) return `linear-gradient(to ${dy > 0 ? 'bottom' : 'top'} ${dx > 0 ? 'right' : 'left'},${this.stops()})`;
        const a = dx ? s.X : s.Y, k = dx || dy; return `linear-gradient(to ${dx ? 'right' : 'bottom'},${[...this.GradientStops].map(q => `${q.Color.css()} ${(a + q.Offset * k) * 100}%`).join(',')})`; }
    svg(id) { return `<linearGradient id="${id}" x1="${this.StartPoint.X}" y1="${this.StartPoint.Y}" x2="${this.EndPoint.X}" y2="${this.EndPoint.Y}">${this.svgStops()}</linearGradient>`; }
}
class RadialGradientBrush extends GradientBrush {
    constructor(a, b) { super(); if (a) { this.GradientStops.Add(new GradientStop(a, 0)); this.GradientStops.Add(new GradientStop(b, 1)); } this.Center = new Point(0.5, 0.5); this.GradientOrigin = new Point(0.5, 0.5); this.RadiusX = this.RadiusY = 0.5; }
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
const $evt = (n, dom, cap, filter) => Object.defineProperty(UIElement.prototype, n, { get() { return this['_' + n] ?? null; }, set(f) { const first = this['_' + n] === undefined; this['_' + n] = f; if (first) this.el.addEventListener(dom, e => { const h = this['_' + n]; if (!h || filter && !filter(e)) return; const a = { Handled: false, Key: e.key, e }; h(this, a); if (a.Handled) { e.stopPropagation(); if (dom === 'keydown') e.preventDefault(); } }, cap); } });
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
class Control extends FrameworkElement { }
$font(Control); $ease(Control, 'Background', function (v) { this.el.style.background = v ? v.css() : ''; }); $ease(Control, 'BorderBrush', function (v) { this.el.style.borderColor = v.css(); }); $ease(Control, 'BorderThickness', function (v) { this.el.style.borderWidth = v.css(); }); $ease(Control, 'Padding', function (v) { this.el.style.padding = v.css(); });
class TextBox extends Control {
    constructor() { super('input'); this.el.classList.add('tb'); this.el.spellcheck = false; this.el.addEventListener('input', () => { if (this.TextChanged) this.TextChanged(this, {}); }); this.TextChanged = null; }
    get Text() { return this.el.value; } set Text(v) { this.el.value = v ?? ''; } set MaxLength(v) { this.el.maxLength = v; } set CaretBrush(v) { this.el.style.caretColor = v.css(); } set IsReadOnly(v) { this.el.readOnly = v; } SelectAll() { this.el.select(); }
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
class Image extends FrameworkElement { constructor() { super(); this.el.classList.add('im'); this._Stretch = 2; } $show() { const s = this._Source; if (!s || !this._Width) return; if (s instanceof BitmapImage) { this.el.style.background = `url("${s.url}") center/${this._Stretch === 3 ? 'cover' : '100% 100%'} no-repeat`; return; } if (isNaN(this._Height)) return; if (!this.n) { this.n = s.node.cloneNode(true); this.n.classList.add('bk'); this.el.replaceChildren(this.n); } this.n.style.transform = `scale(${this._Width / s.w},${this._Height / s.h})`; } }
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
    get Content() { return this._c; } set Content(x) { this._c = x; const page = x._child; this.el.replaceChildren(); this.stage = $D.createElement('div'); this.stage.className = 'stage'; this.el.appendChild(this.stage); this.stage.appendChild(page.el); page.el.style.position = 'absolute'; page.el.style.left = page.el.style.top = '0'; const fit = () => { const w = innerWidth, h = innerHeight; $scale = Math.min(w / 1440, h / 860); this.stage.style.transform = `translate(${(w - 1440 * $scale) / 2}px,${(h - 860 * $scale) / 2}px) scale(${$scale})`; }; fit(); addEventListener('resize', fit); }
    set PreviewKeyDown(f) { this._k = f; if (!this.$k) { this.$k = true; addEventListener('keydown', e => { if (!this._k) return; const a = { Handled: false, Key: e.key }; this._k(this, a); if (a.Handled) { e.preventDefault(); e.stopPropagation(); } }, true); } } get PreviewKeyDown() { return this._k ?? null; }
    OnClosed() { } $layout() { }
}
for (const n of ['Width', 'Height', 'MinWidth', 'MinHeight']) Object.defineProperty(Window.prototype, n, { set() { } });
class Application { Run(w) { $D.getElementById('app').appendChild(w.el); } set DispatcherUnhandledException(f) { this.f = f; $unhandled = e => { console.error(e); const a = { Exception: e }; f(this, a); }; addEventListener('error', e => $unhandled(e.error || new Error(e.message))); addEventListener('unhandledrejection', e => $unhandled(e.reason)); } get DispatcherUnhandledException() { return null; } }
const MessageBoxButton = { OK: 0, YesNo: 1 }, MessageBoxImage = { Warning: 1 }, MessageBoxResult = { Yes: 'Yes', No: 'No' }, MessageBox = { Show(t, c, b) { if (b === 1) return confirm(t) ? 'Yes' : 'No'; $toast(t); return 'OK'; } };
/** 遊戲內的確認視窗：按「離開」回傳 true。不用瀏覽器內建的 confirm，因為它可能被瀏覽器關掉。 */
const $ask = (text, yes) => new Promise(done => {
    const old = $D.getElementById('ask'); if (old) return done(false);
    const d = $D.createElement('div'), b = $D.createElement('div'), q = $D.createElement('p'), y = $D.createElement('button'), n = $D.createElement('button'); d.id = 'ask'; q.textContent = text; y.textContent = yes; y.className = 'yes'; n.textContent = '取消';
    const end = r => { removeEventListener('keydown', key, true); d.remove(); done(r); }, key = e => { e.stopImmediatePropagation(); if (e.key === 'Escape') { e.preventDefault(); end(false); } };
    y.onclick = () => end(true); n.onclick = () => end(false); d.onclick = e => { if (e.target === d) end(false); }; addEventListener('keydown', key, true); b.append(q, y, n); d.append(b); $D.body.append(d); n.focus();
});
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
    link() { const u = new URL(location.href); u.search = ''; u.hash = ''; u.searchParams.set('room', this.code); return u.href; },
    async copy() { try { await navigator.clipboard.writeText(this.link()); $toast('已複製邀請連結，貼給朋友就能加入'); } catch (_) { prompt('請複製這個連結傳給朋友', this.link()); } }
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
    static el(name) { const m = this.m ??= new Map(); let l = m.get(name); if (!l) m.set(name, l = []); let a = l.find(x => x.paused || x.ended); if (!a) { if (l.length >= 6) a = l[0]; else l.push(a = new Audio($asset('Sounds/' + name + '.mp3'))); } return a; }
    static go(name, vol) { const a = this.el(name); a.currentTime = 0; a.volume = Math.min(1, vol); const p = a.play(); if (p) p.catch(() => { }); }
    static Play(name) { if (Settings.Volume <= 0.001 || !SOUNDS.has(name)) return; this.go(name, Settings.Volume); }
    static Voice(name) { if (Settings.Volume <= 0.001) return '音量目前是 0%'; if (!SOUNDS.has(name)) return '找不到語音檔「' + name + '」'; this.go(name, Settings.Volume * 1.25); return null; }
}

// 由 tool/Tr.cs 從 C# 原始碼自動產生，請勿手動修改
class AiBrain{
 static EasyMistake=0.4;
 static HardDrive=1.25;
 static HardRevenge=0.3;
 static MadKill=2.5;
 static MadReckless=0.6;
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
if(!this.v.Started){return;}
if(this.pf==null){this.InitGuess();}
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
 InitGuess(){
let n=this.v.Seats.length;
this.pf=$arr(n,null);
this.grudge=$arr(n,0);
for(let i=0;i<n;i++){this.pf[i]=$L.ToArray($L.Select($L.Range(0,3),((f)=>(this.v.Setup[f]-(f===this.v.Identity?1:0))/(n-1))));}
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
let left=this.v.Setup[f]-$L.Count(this.known,((s)=>this.pf[s][f]>0.5));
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
let total=this.v.Seats.length-1,left=this.v.Setup[f]-(this.v.Identity===f?1:0);
return this.pf[s][f]<=0?0:left/total;
}
 Num(s,c){
return $L.Count(this.v.Seats[s].Intel,((x)=>x.Has(c)));
}
 RoleOf(s){
return this.v.Seats[s].Role;
}
 static Step(t,have,need){
let left=need-have;
return left<=1?t[2]:left===2?t[1]:left===3?t[0]:1;
}
 Value(s,c){
let k=this.Num(s,c);
let b=Math.min(2,k);
let angry=this.Hard&&s!==this.me&&c===CardColor.Black?0.3*AiBrain.Hurt[b]*Math.min(2,this.grudge[s])*(this.Neutral?0.5:1-this.Ally(s)):0;
if(this.Neutral&&s!==this.me&&c===CardColor.Black&&$L.Count(this.Living())===2){return AiBrain.Hurt[b];}
if(this.Neutral){return s===this.me?this.MyMission(c):this.OthersMission(s,c)+(this.Mad&&c===CardColor.Black&&this.OthersMission(s,c)>=0?0.5*AiBrain.Hurt[b]:0)+(this.RoleOf(this.me)===Role.Viper?0:angry);}
if(this.lv===AiLevel.Easy&&s!==this.me&&c===CardColor.Black&&k>=2&&!this.MustStop(s)){return (-15);}
if(this.Mad&&s!==this.me&&c===CardColor.Black){return AiBrain.Hurt[b]*(2.5*this.Foe(s)-this.Ally(s)+0.6*(1-this.Foe(s)-this.Ally(s)))+angry;}
if(c===CardColor.Black){return s===this.me?(-1.5)*AiBrain.Hurt[b]:AiBrain.Hurt[b]*(this.Foe(s)-this.Ally(s)+0.15*(1-this.Foe(s)-this.Ally(s)))+angry;}
let mine=(c===CardColor.Red)===(this.v.Identity===Faction.Lurker);
let x=mine?this.Ally(s)*AiBrain.Win[Math.min(2,k)]*(this.Hard?1.25:1):-(this.Foe(s))*AiBrain.Win[Math.min(2,k)];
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
let dead=(-1.5)*AiBrain.Hurt[Math.min(2,b)];
if(r===Role.XiaoBai&&!this.AnyDead){dead=AiBrain.Step(AiBrain.Win,b,3);}
if(r===Role.LaoGui&&$L.Count(this.v.Hand,((x)=>x.Color===CardColor.Red))>=3){dead=AiBrain.Step(AiBrain.Win,b,3);}
if(r===Role.FuPing&&this.AnyDead){dead=AiBrain.Step(AiBrain.Win,b,3);}
if(r===Role.Beauty&&b>=1){dead*=1.5;}
if(r===Role.LiuJie&&b<2){return AiBrain.Step(AiBrain.Win,this.v.Seats[this.me].Intel.length,6)-(c===CardColor.Black?1:0);}
if(c===CardColor.Black){return dead;}
return AiBrain.Collects(r,c)?AiBrain.Step(AiBrain.Win,this.Progress(this.me,r),AiBrain.Need(r)):0;
}
 OthersMission(s,c){
let k=Math.min(2,this.Num(s,c));
let r=this.RoleOf(this.me);
if(c!==CardColor.Black){
let w=-(this.Prob(s,c===CardColor.Red?Faction.Lurker:Faction.Bureau))*AiBrain.Win[k];
let o=this.RoleOf(s)===Role.None?null:Roles.Get(this.RoleOf(s));
if(r===Role.Beauty&&this.Num(this.me,CardColor.Black)<=1&&o!=null){return o.Male?-(w):w;}
if(r===Role.Tuxedo&&o!=null){return o.Female?-(w):w;}
if(r===Role.Viper&&!this.AnyDead){return -(w);}
return w;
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
 Takes(s,c,t,forced){
if(forced||this.v.Seats[s].Locked){return 1;}
if(t===Trans.Text){
if(c===CardColor.Black){return this.RoleOf(s)===Role.LiuJie||this.RoleOf(s)===Role.XiaoBai?0.2:0.02;}
let p=this.Prob(s,c===CardColor.Red?Faction.Lurker:Faction.Bureau);
return this.Hard?0.55+0.4*p:0.1+0.85*p;
}
let b=this.Num(s,CardColor.Black);
return b===0?0.55:b===1?0.35:0.06;
}
 Takes$1(s,c,t,forced){
let p=this.Takes(s,c.Color,t,forced);
if(!c.Mixed||t!==Trans.Text||forced||this.v.Seats[s].Locked){return p;}
let b=this.Num(s,CardColor.Black);
return this.Num(s,c.Color)>=2?p:p*(b===0?0.8:b===1?0.5:0.05);
}
 SendValue(c,target,lockOn){
if(this.lv===AiLevel.Easy&&!this.Neutral&&c.Has(CardColor.Black)&&target>=0&&target!==this.me&&this.Num(target,CardColor.Black)>=2&&!this.MustStop(target)){return (-50);}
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
if(this.lv===AiLevel.Easy){return this.rng.Next(3)===0;}
return $L.All(this.v.Hand,((c)=>c.Has(CardColor.Black)))||$L.All(this.v.Hand,((c)=>this.Keep(c)<0.4))||this.Hard&&$L.Sum(this.v.Hand,((c)=>this.Keep(c)))<1.1;
}
 WantsIt(){
let t=this.v.Transit;
if(t.Card!=null&&Math.abs(this.Value$1(this.me,t.Card))>=60){return this.Value$1(this.me,t.Card)>0;}
if(this.lv===AiLevel.Easy&&this.rng.NextDouble()<0.4){
if(this.rng.NextDouble()<0.1){return this.rng.Next(2)===0;}
if(t.Card!=null){return this.Value$1(this.me,t.Card)>0;}
return this.Num(this.me,CardColor.Black)<2&&this.rng.Next(2)===0;
}
if(!this.Hard&&this.rng.NextDouble()<0.08){return this.rng.Next(2)===0;}
let mine=t.Card!=null?this.Value$1(this.me,t.Card):this.UnknownValue(this.me,t.Trans);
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
if(this.lv===AiLevel.Easy){
if(spare){
let burn=this.Burn(plays,q);
if(burn!=null&&this.rng.Next(3)>0){return burn;}
if(!hoard&&this.rng.NextDouble()<0.35){for(let o of $it($L.OrderBy($L.Where(plays,((x)=>x.Func===Func.Probe||x.Func===Func.Lock)),((x)=>this.rng.Next())))){
let t=$L.ToList($L.Where(o.Targets,((x)=>o.Func===Func.Probe?!this.known.has(x):this.Ally(x)<0.9)));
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
for(let o of $it($L.Where(plays,((x)=>x.Func===Func.Probe&&!hoard&&!(this.Neutral&&this.RoleOf(this.me)!==Role.LiuJie))))){
if(!this.v.Sent&&this.v.Hand.length<=2&&!this.Hard){break;}
let pfac=this.CardOf(o).ProbeFaction;
if(this.v.Setup[pfac]===0){continue;}
let t=$L.ToList($L.OrderBy($L.Where(o.Targets,((x)=>!this.known.has(x)&&this.pf[x][pfac]>0)),((x)=>Math.abs(this.pf[x][pfac]-0.5)-(this.Hard?0.3*Math.min(2,this.grudge[x]):0)+this.rng.NextDouble()*0.05)));
if(t.length>0){return AiBrain.Use(o,t[0],q);}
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
let x=this.SendValue$1(o,s,s)-this.Keep(this.CardOf(l))-(l.Skill===Skill.BianZhuang?6:0);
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
let x=this.SendValue$1(o,t,(-1))+this.Bluff(this.CardOf(o),t)+this.rng.NextDouble()*noise;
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
if($C.has(o.Targets,this.me)&&this.Num(this.me,CardColor.Black)>=2&&this.Value(this.me,CardColor.Black)<0){return AiBrain.Use(o,this.me,q);}
if(this.Neutral){
if(this.RoleOf(this.me)===Role.Viper&&!this.AnyDead){for(let t of $it(o.Targets)){if(this.Num(t,CardColor.Black)>=2){return AiBrain.Use(o,t,q);}}}
return null;
}
let his=this.v.Identity===Faction.Lurker?CardColor.Blue:CardColor.Red;
if(this.Thinks){for(let t of $it(o.Targets)){if(t!==this.me&&this.Foe(t)>=0.7&&this.Num(t,his)>=2&&this.Num(t,CardColor.Black)<2&&$L.Any(this.v.Seats[t].Intel,((x)=>x.Mixed&&x.Color===his))){return AiBrain.Use(o,t,q);}}}
let need=this.Hard?0.7:0.75;
for(let t of $it(o.Targets)){if(t!==this.me&&this.Ally(t)>=need&&this.Num(t,CardColor.Black)>=2){return AiBrain.Use(o,t,q);}}
return null;
}
 Respond(q){
if(q.Options.length===0||this.Alone){return null;}
let sk=this.UseSkill(q);
if(sk!=null){return sk;}
let plays=$L.ToList($L.Where(q.Options,((o)=>o.Kind===OptKind.Play&&!(AiBrain.Twice(o.Func)&&$L.Any(this.v.Stack,((k)=>k.Seat===this.me&&k.Func===o.Func))))));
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
if((x=has(Func.Intercept))!=null&&!q.AtMe&&tr!=null&&tr.Card!=null&&$L.All(this.v.Stack,((s)=>s.Func!==Func.Intercept))&&this.Value$1(this.me,tr.Card)>=60&&this.Reach()<0.9&&this.rng.NextDouble()<0.6){return AiBrain.Use(x,(-1),q);}
return null;
}
let b=this.Burn(plays,q);
if(b!=null){return b;}
if((x=has(Func.Expose))!=null&&this.v.Stack.length>0&&!(this.Neutral&&this.RoleOf(this.me)===Role.SteelK)){
let top=this.v.Stack[this.v.Stack.length-1];
if($C.has(x.Targets,top.Id)&&this.rng.NextDouble()<(this.Mad?1:this.Hard?0.95:0.7)&&this.Harm(top)>4){return AiBrain.Use(x,top.Id,q);}
}
if(tr==null){return null;}
if(q.AtMe){
if((x=has(Func.Decode))!=null&&tr.Card==null&&this.rng.NextDouble()<(this.Hard?0.8:0.5)){return AiBrain.Use(x,(-1),q);}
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
let prey=tr.Trans===Trans.Direct?tr.Target:tr.At===tr.Sender?this.NextOf(tr.At,tr.Dir):tr.At;
if(prey>=0&&$C.has(x.Targets,prey)&&!this.v.Seats[prey].Locked&&!this.v.Seats[prey].Lured&&this.Num(prey,CardColor.Black)>=2&&this.Value$1(prey,tr.Card)>60){return AiBrain.Use(x,prey,q);}
}
if(this.v.Stack.length>0&&this.v.Stack[this.v.Stack.length-1].Func===Func.Intercept&&tr.Card==null){return null;}
if(tr.Card!=null){
let worst;
let foe=this.WorstTaker({get v(){return worst;},set v($){worst=$;}});
let c=tr.Card;
let team=Math.max(0,this.Expect());
if((x=has(Func.Intercept))!=null&&this.WorthTaking(this.Value$1(this.me,c)-team,worst,c)){return AiBrain.Use(x,(-1),q);}
if((x=has(Func.Lure))!=null&&foe>=0&&worst<(-25)&&$C.has(x.Targets,foe)){return AiBrain.Use(x,foe,q);}
}
else {if(tr.Target===this.me&&(x=has(Func.Lure))!=null&&$C.has(x.Targets,this.me)&&this.Hard&&this.Num(this.me,CardColor.Black)>=2&&this.Ally(tr.Sender)<0.4&&this.Value(this.me,CardColor.Black)<0){return AiBrain.Use(x,this.me,q);}
else {if((x=has(Func.Intercept))!=null&&this.Num(this.me,CardColor.Black)<2&&this.UnknownValue(this.me,tr.Trans)>25&&this.Reach()<0.5&&this.rng.NextDouble()<(this.Hard?0.5:0.15)){return AiBrain.Use(x,(-1),q);}}}
return null;
}
 Reach(){
let tr=this.v.Transit;
if(tr==null||this.v.Seats[this.me].Lured||$L.Any(this.v.Stack,((s)=>s.Func===Func.Intercept||s.Func===Func.Lure&&s.Target===this.me))){return 0;}
if(tr.Trans===Trans.Direct){return tr.Target===this.me?1:0;}
let p=1;
let at=tr.At;
if(at!==tr.Sender&&at!==this.me&&!this.v.Seats[at].Lured){p=1-(this.v.Seats[at].Locked?1:tr.Card!=null?this.Takes$1(at,tr.Card,tr.Trans,false):0.45);}
for(let i=0;i<this.v.Seats.length;i++){
at=this.NextOf(at,tr.Dir);
if(at===this.me){return p;}
if(at===tr.Sender){return 0;}
if(!this.v.Seats[at].Lured){p*=1-(this.v.Seats[at].Locked?1:tr.Card!=null?this.Takes$1(at,tr.Card,tr.Trans,false):0.45);}
}
return 0;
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
for(let i=0,s=tr.At===tr.Sender?this.NextOf(tr.At,tr.Dir):tr.At;i<this.v.Seats.length&&s!==tr.Sender;i++,s=this.NextOf(s,tr.Dir)){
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
if(tr.Trans===Trans.Direct){
if(tr.Target>=0&&!this.v.Seats[tr.Target].Lured){
left=1-this.Takes$1(tr.Target,c,tr.Trans,false);
sum=(1-left)*this.Value$1(tr.Target,c);
}
}
else {for(let s=tr.At,i=0;i<this.v.Seats.length;i++,s=this.NextOf(s,tr.Dir)){
if(s===tr.Sender){
if(i===0){continue;}
break;
}
if(s===this.me||!this.v.Seats[s].Alive||this.v.Seats[s].Lured){continue;}
let p=this.Takes$1(s,c,tr.Trans,false);
sum+=left*p*this.Value$1(s,c);
left*=1-p;
}}
return sum+left*this.Value$1(tr.Sender,c);
}
 NextOf(s,dir){
do {s=(s+dir+this.v.Seats.length)%this.v.Seats.length;} while(!this.v.Seats[s].Alive);
return s;
}
 Harm(k){
let foe=1-this.Ally(k.Seat);
{let hit;switch(k.Func){
case Func.Lock:
if(k.Target===this.me){return 6*foe*(1+this.Num(this.me,CardColor.Black));}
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
let tr=this.v.Transit;
let quiet=this.v.Stack.length===0;
for(let o of $it($L.Where(q.Options,((x)=>x.Kind===OptKind.Skill)))){
if(this.lv===AiLevel.Easy&&this.rng.NextDouble()<(o.Skill===Skill.TouLong?0.4:0.7)){continue;}
{let who,best,top,w,f,rich,shady,man,spite,ex,now;switch(o.Skill){
case Skill.SuYi:
if(q.AtMe||tr.Card==null&&this.rng.NextDouble()<0.3){return AiBrain.Use(o,(-1),q);}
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
if(!this.v.Sent&&this.v.Hand.length<5){break;}
for(let t of $it(o.Targets)){if($L.Any(this.v.Seats[t].Intel,((c)=>this.Value$1(this.me,c)>=60))||this.Threat(t)>40){return AiBrain.Use(o,t,q);}}
break;
case Skill.ShengDong:
if(tr==null||tr.Card==null){break;}
;
f=this.WorstTaker({get v(){return w;},set v($){w=$;}});
if(f>=0&&w<(-25)&&$C.has(o.Targets,f)){return AiBrain.Use(o,f,q);}
break;
case Skill.XueRan:
if(this.HasBlack){for(let t of $it(o.Targets)){if(this.Num(t,CardColor.Black)>=2&&this.Value(t,CardColor.Black)>15){return AiBrain.Use(o,t,q);}}}
break;
case Skill.JieShang:
if(tr==null||$L.Any(this.v.Stack,((s)=>s.Func===Func.Intercept))||this.Reach()>0.9){break;}
if(tr.Card!=null){
let wt;
this.WorstTaker({get v(){return wt;},set v($){wt=$;}});
if(this.Value$1(this.me,tr.Card)>=60||tr.Card.Color!==CardColor.Black&&wt<(-25)){return AiBrain.Use(o,(-1),q);}
}
else {if(this.Num(this.me,CardColor.Black)<2&&this.UnknownValue(this.me,tr.Trans)>25&&this.rng.NextDouble()<0.4){return AiBrain.Use(o,(-1),q);}}
break;
case Skill.XianJi:
if(this.v.Turn!==this.me||!quiet){break;}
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
if($L.Any(q.Options,((x)=>x.Kind===OptKind.Send&&$L.Any(((x.Targets??[(-1)])),((t)=>this.SendValue$1(x,t,(-1))>25))))){return AiBrain.Use(o,(-1),q);}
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
if(this.v.Sent||this.v.Hand.length<2){break;}
if(o.Skill===Skill.TianYi&&!$L.Any(q.Options,((x)=>x.Kind===OptKind.Play&&x.Func===Func.Lock))){break;}
if($L.Any(q.Options,((x)=>x.Kind===OptKind.Send&&$L.Any(this.Living(),((t)=>(x.Targets==null||$C.has(x.Targets,t))&&this.SendValue$1(x,t,t)>=(o.Skill===Skill.LengXue&&!$L.Any(q.Options,((y)=>y.Kind===OptKind.Play&&y.Func===Func.Lock))?5:20)))))){return AiBrain.Use(o,(-1),q);}
break;
case Skill.GuiJi:
if(this.Neutral&&this.v.Hand.length>=8){return AiBrain.Use(o,(-1),q);}
break;
case Skill.HeJin:
if(!this.Neutral&&this.Num(this.me,CardColor.Black)<2||this.Num(this.me,CardColor.Black)<2){break;}
if(q.Kind===AskKind.Main?!this.v.Sent:quiet&&tr!=null&&(q.AtMe&&this.v.Seats[this.me].Locked||this.v.Stack.length>0)){return AiBrain.Use(o,(-1),q);}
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
if(tr.Card==null&&quiet&&(this.Hard||this.rng.NextDouble()<0.6)){return AiBrain.Use(o,(-1),q);}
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
 WantsSkill(q){
if(this.lv===AiLevel.Easy&&this.rng.NextDouble()<0.25){return false;}
let a=q.About;
{let st,c,lt;switch(q.Skill){
case Skill.ChengFu:
st=$L.LastOrDefault(this.v.Stack,((s)=>s.Func===Func.Probe));
c=st!=null?st.Card:$L.LastOrDefault([...this.probes.values()]);
return c!=null&&c.ProbeEffect===ProbeEffect.Draw;
case Skill.JiuMei:
return this.Neutral||a>=0&&this.Ally(a)>0.5;
case Skill.JiZhong:
return a<0||this.Ally(a)<0.9;
case Skill.HeMou:
return this.Num(this.me,CardColor.Black)===0&&!this.Neutral&&this.rng.NextDouble()<0.3;
case Skill.LiangJian:
;
return this.BestLock($L.ToList(this.Living()),{get v(){return lt;},set v($){lt=$;}})>1;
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
return this.Neutral;
case Skill.FuDi:
if(this.v.Seats[this.me].RoleUp){return this.Num(this.me,CardColor.Black)<2&&$L.Any(this.v.Hand,((x)=>this.BestPlace(x)>=6));}
return $L.Any(this.v.Hand,((x)=>this.BestPlace(x)>=2));
default:
return true;
}}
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
 constructor(seat,level,r){this.me=seat;
this.lv=level;
this.rng=r;
this.sly=this.lv===AiLevel.Hard&&r.NextDouble()<0.5;}
}
$lazy(AiBrain,{
 Win:()=>[2,7,100],
 Hurt:()=>[1.5,6,70],
 Tints:()=>$L.ToArray($L.Select($L.Range(0,5),((i)=>$init(new Card(),$o1=>{$o1.Color=(i%3);$o1.Mixed=i>2;}))))});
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
return f===Faction.Lurker?"潛伏戰線":f===Faction.Bureau?"軍情局":f===Faction.Bystander?"打醬油的":"身份已移除";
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
return "猜測："+$s(Names.Of$3(c.ProbeFaction))+"\n猜中："+$s((c.ProbeEffect===ProbeEffect.Discard?"棄 1 張手牌":"抽 2 張牌"))+"\n沒中：「"+$s(c.ProbeText)+"」";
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
return "只能當作情報。收下的人是"+$s((c.Color===CardColor.Red?"軍情局或打醬油的":c.Color===CardColor.Blue?"潛伏戰線或打醬油的":"潛伏戰線或軍情局"))+"時，抽 1 張牌。";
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
else {if(f[5]==="抽2"){pe=ProbeEffect.Draw;}
else {throw new FormatException($s(where)+"試探效果只能填 棄1 或 抽2");}}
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
 Alive=true;
 Killed=false;
 Revealed=false;
 Connected=true;
 Auto=false;
 Kills=0;
 LimitUsed=false;
 Plotted=false;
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
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.TurnStart;$o1.Seat=p.Seat;})));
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
if(this.sent&&opts.length===1){break;}
if(!this.sent){opts.push($init(new Option(),$o1=>{$o1.Kind=OptKind.EndTurn;$o1.Id=opts.length;}));}
}
let a=(await this.AskOne(p.Seat,AskKind.Main,opts,0,null));
let o1=$L.FirstOrDefault(opts,((x)=>x.Id===a.OptionId));
if(o1==null){continue;}
if(o1.Kind===OptKind.EndTurn){
if(!this.sent){(await this.LoseByNoIntel(p));}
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
let mode=by===Skill.None?card.Trans:Trans.Direct;
$C.remove(p.Hand,card);
this.sent=true;
this.lured.clear();
this.skillLured.clear();
if(mode!==Trans.Direct||!$C.has(this.Others(p.Seat),target)){target=(-1);}
this.transit=$init(new Engine_Transit(),$o1=>{$o1.Card=card;$o1.Sender=p.Seat;$o1.At=p.Seat;$o1.Target=target;$o1.Mode=mode;$o1.FaceUp=mode===Trans.Text;});
$C.setAdd(this.transit.Known,p.Seat);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Declare;$o1.Seat=p.Seat;$o1.Target=target;$o1.Trans=mode;$o1.Card=card;}),this.SeeTransit()));
if(by!==Skill.None){
p.LimitUsed=true;
(await this.Show(p,by,target));
}
if(by===Skill.HeiWen&&target>=0){
$C.setAdd(this.locked,target);
$C.setAdd(this.skillLocked,target);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Locked;$o1.Seat=p.Seat;$o1.Target=target;$o1.Func=Func.Lock;$o1.Skill=by;})));
(await this.OfferFlipDraw(this.P[target]));
}
if((await this.Travel(Engine_Stage.Declare))){return;}
if(mode===Trans.Direct){
if(target>=0&&this.P[target].Alive&&!this.Skips(target)){
(await this.MoveTo(target));
if((await this.Travel(Engine_Stage.Arrive))){return;}
let ok=this.P[target].Alive&&!this.transit.Reversed&&!this.Skips(target);
if(ok&&(await this.Accepts(target))){
(await this.Receive(target));
return;
}
if(ok){(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Refuse;$o1.Seat=target;})));}
}
(await this.ComeBack(p));
return;
}
let cur=p.Seat;
while(true){
do {cur=this.Next(cur,this.transit.Dir);} while(cur!==p.Seat&&(!this.P[cur].Alive||this.Skips(cur)));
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
if(!this.P[cur].Alive||this.Skips(cur)){continue;}
if((await this.Accepts(cur))){
(await this.Receive(cur));
return;
}
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Refuse;$o1.Seat=cur;})));
}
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
let skill=this.takenBySkill;
this.transit.Taker=(-1);
if(!this.P[s].Alive){continue;}
(await this.Trap(s));
if(!this.P[s].Alive){continue;}
if(skill){
(await this.Caught(s));
return true;
}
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
(await this.MoveTo(to));
(await this.Receive(to));
return true;
}
 async ComeBack(p){
this.transit.Reversed=false;
this.transit.Back=true;
(await this.MoveTo(p.Seat));
if(p.Is(Role.Chief)&&!this.transit.Swapped&&!this.encrypted){(await this.RunStack(Engine_Stage.Arrive));}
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
 async Gain(p,c,source,animFrom,passed){
p.Intel.push(c);
$C.setAdd(this.fresh,c.Id);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Receive;$o1.Seat=p.Seat;$o1.Target=animFrom;$o1.Card=c;$o1.Flag=passed;})));
let good=c.Color!==CardColor.Black,fake=c.Has(CardColor.Black);
if(fake){(await this.CheckDeath(p,source));}
(await this.AfterAny(p,passed?source:(-1)));
if(good){(await this.AfterGood(p,passed?source:(-1)));}
if(fake){(await this.AfterFake(p,passed?source:(-1)));}
}
 async CheckDeath(p,source){
if(p.Num(CardColor.Black)<3||p.Armored||!p.Alive){return;}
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
let hand=$L.ToList(p.Hand);
$C.addRange(this.limbo,hand);
p.Hand.length=0;
$C.addRange(this.discard,p.Intel);
p.Intel.length=0;
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Death;$o1.Seat=p.Seat;$o1.Factions=[p.Identity];$o1.Role=p.Role;})));
(await this.OnDeath(p,hand,heir));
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
while(true){
while(this.stack.length>0&&this.stack[this.stack.length-1].Cancelled){this.stack.splice(this.stack.length-1,1);}
if(this.stack.length===0){
if(st===Engine_Stage.Main){return;}
if(this.transit.Taker>=0||this.transit.Push>=0||this.transit.Reversed){return;}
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
let moving=st!==Engine_Stage.Main&&free&&!this.transit.Back;
if(moving){this.AddLockSkills(p,list);}
this.AddAnyCard(p,list,st);
this.AddResponseSkills(p,list,moving,st===Engine_Stage.Arrive&&free&&this.transit.At===p.Seat);
this.AddAnytimeSkills(p,list);
return this.Number(list);
}
 get Free(){
return this.transit!=null&&this.transit.Taker<0&&this.transit.Push<0&&!this.transit.Reversed;
}
 CanPlay(p,f,st,t){
t.v=null;
let mine=p.Seat===this.turn,main=st===Engine_Stage.Main&&this.stack.length===0&&mine,moving=st!==Engine_Stage.Main&&this.Free&&!this.transit.Back,atMe=st===Engine_Stage.Arrive&&this.Free&&this.transit.At===p.Seat;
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
return t.v.length>0;
case Func.Expose:
t.v=$L.ToList($L.Reverse($L.Select($L.Where(this.stack,((x)=>x.ExposableBy(false)&&x.Seat!==p.Seat)),((x)=>x.Id))));
return t.v.length>0;
case Func.Lure:
t.v=this.LureTargets(p);
return moving&&t.v.length>0;
case Func.Intercept:
return moving&&!this.encrypted&&!mine&&this.transit.At!==p.Seat&&!this.Skips(p.Seat);
case Func.Swap:
return moving&&!this.encrypted;
case Func.Transfer:
t.v=this.Others(p.Seat);
return atMe&&!this.encrypted&&!this.transit.Back&&!this.locked.has(p.Seat)&&t.v.length>0;
case Func.Gamble:
t.v=$L.ToList($L.Select($L.Where(this.P,((x)=>x.Alive)),((x)=>x.Seat)));
return main&&this.deck.length>0;
case Func.Weigh:
return main&&p.Hand.length>1;
case Func.Reinforce:
return main;
case Func.Return:
return atMe&&!this.encrypted&&!this.transit.Back&&!this.locked.has(p.Seat);
case Func.Decode:
return atMe&&!this.encrypted;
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
if(!gone){{let guess,aim,luck,hands,t,burn,hit;switch(it.As){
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
aim=this.transit.Target;
this.discard.push(this.transit.Card);
this.transit.Card=it.Card;
this.transit.FaceUp=true;
this.transit.Known.clear();
e.Type=Ev.Replaced;
e.Card=it.Card;
(await this.Emit(e));
if(aim>=0&&aim!==it.Seat&&this.transit.At!==aim){(await this.Trap(it.Seat));}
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
if(e.Type===Ev.Locked){
(await this.OfferFlipDraw(this.P[it.Target]));
(await this.AfterLock(this.P[it.Seat]));
}
if(e.Type===Ev.Negated&&negatedCard){(await this.AfterNegated(this.P[e.Target]));}
if(e.Type===Ev.Negated&&it.Skill!==Skill.FanJi){(await this.AfterDecode());}
}
 async ResolveProbe(it,e){
let t=this.P[it.Target];
let c=it.Card;
this.removed.push(c);
(await this.OfferFlipDraw(t));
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
e.Count=2;
(await this.Emit(e));
rec.Drew=(await this.DrawCards(t,2)).length;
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
v.Seats.push($init(new SeatView(),$o1=>{$o1.Name=p.Name;$o1.Kind=p.Kind;$o1.Level=p.Level;$o1.HandCount=p.Hand.length;$o1.Intel=$L.ToList(p.Intel);$o1.Alive=p.Alive;$o1.Killed=p.Killed;$o1.Locked=this.locked.has(p.Seat);$o1.Lured=this.Skips(p.Seat);$o1.Connected=p.Connected;$o1.Auto=p.Auto;$o1.Identity=this.started&&know?p.Identity:(-1);$o1.Secret=know&&!p.Revealed&&!this.over;$o1.Role=p.RoleKnown||this.over||p.Seat===me?p.Role:Role.None;$o1.RoleUp=p.RoleUp;$o1.RoleKnown=p.RoleKnown||this.over;$o1.Spent=p.RoleKnown||this.over||p.Seat===me?this.SpentSkills(p):null;$o1.Probes=$L.ToList($L.Where(p.Probes,((r)=>r.By===me||p.Seat===me||r.Seen!=null&&$C.has(r.Seen,me))));}));
}
for(let i of $it($L.Where(this.stack,((x)=>!x.Cancelled)))){v.Stack.push($init(new StackView(),$o1=>{$o1.Id=i.Id;$o1.No=this.stack.indexOf(i)+1;$o1.Seat=i.Seat;$o1.Target=i.Target;$o1.Func=i.As;$o1.Skill=i.Skill;$o1.Card=i.Known==null||i.Known.has(me)?i.Card:null;}));}
if(this.transit!=null){v.Transit=$init(new TransitView(),$o1=>{$o1.Back=this.transit.Back;$o1.Sender=this.transit.Sender;$o1.At=this.transit.At;$o1.Target=this.transit.Target;$o1.Dir=this.transit.Dir;$o1.Trans=this.transit.Mode;$o1.FaceUp=this.transit.FaceUp;$o1.Card=this.transit.FaceUp||this.transit.Known.has(me)?this.transit.Card:null;});}
return v;
}
 CardsBalanced(){
let all=$L.ToList($L.Select($L.Concat($L.Concat($L.Concat($L.Concat($L.Concat($L.Concat(this.deck,this.discard),this.removed),this.limbo),$L.SelectMany(this.P,((p)=>$L.Concat(p.Hand,p.Intel)))),$L.Select($L.Where(this.stack,((x)=>!x.Cancelled&&x.Card!=null)),((x)=>x.Card))),this.transit!=null?[this.transit.Card]:$arr(0,null)),((c)=>c.Id)));
return all.length===$L.Count($L.Distinct(all))&&all.length===this.total;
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
let roles=$L.ToList($L.Select($L.Where(main,((s)=>this.P[s].Role!==Role.None)),((s)=>Roles.Get(this.P[s].Role))));
for(let p of $it($L.Where(this.P,((x)=>x.Alive&&ways[x.Seat]===WinWay.None&&x.Identity===Faction.Bystander)))){if(p.Role===Role.Beauty&&p.Num(CardColor.Black)<=1&&$L.Any(roles,((r)=>r.Male))||p.Role===Role.Tuxedo&&$L.Any(roles,((r)=>r.Female))){ways[p.Seat]=WinWay.Shared;}}
for(let s of $it($L.Where(main,((x)=>this.P[x].Is(Role.QiBai))))){
let t=$L.ToList($L.Where(this.Others(s),((x)=>ways[x]===WinWay.None&&Roles.Get(this.P[x].Role).Female)));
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
let withIntel=$L.ToList($L.Where(this.Others(p.Seat),((s)=>this.P[s].Intel.length>0)));
if(p.Is(Role.LaoQiang)&&!p.Plotted){Engine.AddSkill(l,Skill.HeMou,this.Others(p.Seat));}
if(p.Role===Role.HuangQue&&!p.RoleUp){Engine.AddSkill(l,Skill.FuJi,withIntel);}
if(p.Role===Role.BlackRose&&!p.RoleUp){Engine.AddSkill(l,Skill.XueRan,this.Others(p.Seat));}
if(p.Is(Role.Beauty)&&!p.Revealed&&this.BurnTargets().length>0){Engine.AddSkill(l,Skill.AiQing,null);}
if(p.Is(Role.XiaoBai)&&p.Hand.length>=4){Engine.AddSkill(l,Skill.ShouMai,withIntel);}
if(p.LimitUsed||!p.RoleUp){return;}
let good=$L.Count(p.Intel,((c)=>c.Color!==CardColor.Black));
switch(p.Role){
case Role.LaoGui:
if($L.Any(p.Hand,((c)=>c.Has(CardColor.Black)))){Engine.AddSkill(l,Skill.XiSheng,null);}
break;
case Role.Coder:
if(!this.sent){Engine.AddSkill(l,Skill.JiaMi,null);}
break;
case Role.LaoQiang:
if(!p.Revealed){Engine.AddSkill(l,Skill.TanPai,$L.ToList($L.Where(this.Others(p.Seat),((s)=>!this.P[s].Revealed))));}
break;
case Role.LaoJin:
Engine.AddSkill(l,Skill.TianYi,null);
break;
case Role.Killer:
if(!this.sent){Engine.AddSkill(l,Skill.LengXue,null);}
break;
case Role.JiuJiu:
if(good>0){Engine.AddSkill(l,Skill.GuiJi,null);}
break;
case Role.XiaoBai:
if(good>=2){Engine.AddSkill(l,Skill.ChuMai,withIntel);}
break;
case Role.Beauty:
if(this.sent&&p.Num(CardColor.Black)>0){Engine.AddSkill(l,Skill.ChouHen,$L.ToList($L.Where(this.Others(p.Seat),((s)=>this.P[s].Role!==Role.None&&Roles.Get(this.P[s].Role).Male))));}
break;
}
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
if(p.Role===Role.ShanLing&&!p.RoleUp){Engine.AddSkill(l,Skill.JuJi,$L.ToList($L.Where(this.Others(p.Seat),((s)=>this.P[s].Intel.length>0))));}
if(p.Role===Role.FuPing&&!p.RoleUp){Engine.AddSkill(l,Skill.XianJi,$L.ToList($L.Where(this.Others(p.Seat),((s)=>this.P[s].Hand.length>0))));}
if(p.LimitUsed){return;}
if(p.Is(Role.ShanLing)){Engine.AddSkill(l,Skill.DianShe,$L.ToList($L.Select($L.Where(this.P,((x)=>x.Alive&&x.Intel.length>0)),((x)=>x.Seat))));}
if(p.Is(Role.Viper)&&(p.Seat===this.turn||p.Num(CardColor.Black)>0)){Engine.AddSkill(l,Skill.HeJin,null);}
}
 AddResponseSkills(p,l,declare,atMe){
let moving=this.Free&&!this.encrypted;
if(declare&&p.Is(Role.HuangQue)&&!p.LimitUsed&&p.Seat!==this.turn){Engine.AddSkill(l,Skill.TangLang,this.LockTargets(p));}
if(declare&&p.Is(Role.Viper)){Engine.AddSkill(l,Skill.ShengDong,this.LureTargets(p));}
if(this.encrypted){declare=atMe=false;}
if(declare&&p.Role===Role.EMei&&!p.RoleUp&&p.Seat!==this.turn){Engine.AddSkill(l,Skill.JieShang,null);}
if(moving&&p.Role===Role.Coder&&!p.RoleUp){Engine.AddSkill(l,Skill.SuYi,null);}
if(atMe&&p.Is(Role.Chief)&&!this.transit.Swapped){Engine.AddSkill(l,Skill.TouLong,null);}
if(atMe&&p.Is(Role.Holmes)&&!this.transit.FaceUp&&!this.Pending(p,Skill.JieLu)&&p.Hand.length>0){Engine.AddSkill(l,Skill.JieLu,null);}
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
if(o.Func===Func.Probe){for(let h of $it($L.ToList($L.Where(this.P,((x)=>x.Seat!==p.Seat&&x.Seat!==target&&x.Is(Role.Holmes)))))){
$C.setAdd(this.stack[this.stack.length-1].Known,h.Seat);
(await this.Show(h,Skill.ZhenXiang,(-1)));
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Reveal;$o1.Seat=h.Seat;$o1.Target=p.Seat;$o1.Card=c;$o1.Skill=Skill.ZhenXiang;}),[h.Seat]));
}}
if(o.Func===Func.Probe&&p.Is(Role.Chief)){
(await this.Show(p,Skill.GeQiang,(-1)));
(await this.DrawCards(p,2));
(await this.PutBack(p,1,Skill.GeQiang));
}
(await this.Guard(p,o.Func));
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
use=(await this.PickCards(p,p.Intel,1,1,o.Skill,"急中生智：選擇自己面前的 1 張情報，當作【"+$s(Names.Of$4(o.Func))+"】使用",false,p.Seat))[0];
$C.remove(p.Intel,use);
(await this.Push(p.Seat,use,o.Func,o.Skill,target,false));
(await this.Guard(p,o.Func));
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
(await this.Gain(p,pain,p.Seat,p.Seat,false));
if(p.Alive){(await this.DrawCards(p,1));}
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
p.Plotted=true;
break;
case Skill.DianShe:
break;
case Skill.ChuMai:
(await this.MoveIntel(p,(await this.PickCards(p,$L.ToList($L.Where(p.Intel,((c)=>c.Color!==CardColor.Black))),2,2,o.Skill,"出賣：選擇棄掉自己面前的 2 張紅藍情報",false,p.Seat)),false,o.Skill));
break;
case Skill.ChouHen:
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
(await this.Show(p,it.Skill,it.Target));
{let dark,cost,sold,hate,all,n,top1,top2,dark2,got;switch(it.Skill){
case Skill.HeMou:
$C.setAdd(p.KnownTo,t.Seat);
$C.setAdd(t.KnownTo,p.Seat);
(await this.Emit($init(new GameEvent(),$o1=>{$o1.Type=Ev.Peek;$o1.Seat=p.Seat;$o1.Target=t.Seat;$o1.Factions=[p.Identity,t.Identity];}),[p.Seat,t.Seat]));
dark=$L.ToList($L.Where(p.Hand,((c)=>c.Has(CardColor.Black))));
if(!p.Alive||!p.RoleUp||!t.Alive||t.Role===Role.None||!Roles.Get(t.Role).Hidden||dark.length===0||(await this.AskOne(p.Seat,AskKind.Skill,this.YesNo(),1,"合謀：放 1 張黑色手牌到自己面前，把你和"+$s(t.Name)+"的角色都蓋伏？",Skill.HeMou,t.Seat)).OptionId!==0){break;}
cost=(await this.PickCards(p,dark,1,1,it.Skill,"合謀：選擇放到自己面前的黑色手牌",true))[0];
$C.remove(p.Hand,cost);
(await this.Gain(p,cost,p.Seat,p.Seat,false));
if(p.Alive){(await this.Flip(p,false));}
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
this.deck[at]=this.transit.Card;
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
if(p.Unmasked&&(p.Role===Role.Beauty||p.Role===Role.Tuxedo)){l.push(p.Role===Role.Beauty?Skill.AiQing:Skill.JiuMei);}
if(p.Plotted){l.push(Skill.HeMou);}
if(p.Role===Role.DaoFeng&&this.turnUsed.has(Skill.LiangJian)){l.push(Skill.LiangJian);}
if(p.Role===Role.Chief&&this.turnUsed.has(Skill.TouLong)){l.push(Skill.TouLong);}
if(p.LimitUsed){l.push(Roles.Limit(p.Role));}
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
let a=(await this.AskOne(t.Seat,AskKind.Skill,this.YesNo(),1,"城府：對方猜你是"+$s(Names.Of$3(c.ProbeFaction))+"。要"+$s((c.ProbeEffect===ProbeEffect.Draw?"抽 2 張牌":"棄 1 張手牌"))+"嗎？（否＝宣稱「"+$s(c.ProbeText)+"」）",Skill.ChengFu));
return a.OptionId<0?truth:a.OptionId===0;
}
 async AfterLock(p){
if(!p.Is(Role.QiBai)){return;}
(await this.Show(p,Skill.LianDong,(-1)));
(await this.DrawCards(p,3));
(await this.GiveOne(p,Skill.LianDong,"聯動：選擇 1 張手牌分給另一位玩家"));
}
 async AfterDecode(){
for(let p of $it(this.InOrder(this.turn))){if(p.Is(Role.Coder)){
(await this.Show(p,Skill.DongXi,(-1)));
(await this.Flip(p,false));
}}
}
 async AfterNegated(p){
if(!p.Alive||p.Role!==Role.LaoJin||p.RoleUp||!(await this.Want(p,Skill.QiZu,"翻開角色，抽 6 張牌再放回 2 張？",(-1)))){return;}
(await this.Flip(p,true));
(await this.DrawCards(p,6));
(await this.PutBack(p,2,Skill.QiZu));
}
 async AfterProbe(user,t,hit){
if(hit&&user.Is(Role.LiuJie)&&t.Hand.length>0&&(await this.WantLimit(user,Skill.YanXing,"棄掉"+$s(t.Name)+"的全部手牌？",t.Seat))){(await this.DropHand(t,Skill.YanXing));}
if(hit&&user.Is(Role.DaiLi)&&!user.LimitUsed&&$L.Any(user.Hand,((c)=>c.Has(CardColor.Black)))&&(await this.WantLimit(user,Skill.DuoDuo,"在"+$s(t.Name)+"面前放置最多 2 張黑色情報？",t.Seat))){(await this.Place(user,[t.Seat],2,Skill.DuoDuo,null));}
if(user.Is(Role.LiuJie)&&t.Hand.length>0&&(await this.Want(user,Skill.KaoWen,"抽取"+$s(t.Name)+"的 1 張手牌？",t.Seat))){(await this.Steal(user,t,Skill.KaoWen));}
}
 async AfterGood(p,from){
if(from<0||from===p.Seat){return;}
let s=this.P[from];
if(s.Is(Role.DaiLi)){(await this.Place(s,[p.Seat],1,Skill.XiaoLi,"放置 1 張黑色情報到"+$s(p.Name)+"面前？"));}
}
 async AfterFake(p,from){
if(p.Is(Role.Tuxedo)&&(await this.Want(p,Skill.YingXiong,"抽 3 張牌，然後將 1 張手牌放回牌庫頂？",(-1)))){
(await this.DrawCards(p,3));
(await this.PutBack(p,1,Skill.YingXiong));
}
(await this.OfferFuDi(p));
if(p.Is(Role.Holmes)&&p.Hand.length>0&&(await this.WantLimit(p,Skill.XiJie,"從手牌再放 1 張情報到自己面前？",(-1)))){
let more=(await this.PickCards(p,p.Hand,1,1,Skill.XiJie,"細節：選擇放到自己面前的手牌",true))[0];
$C.remove(p.Hand,more);
(await this.Gain(p,more,p.Seat,p.Seat,false));
}
if(p.Is(Role.XiaoMaGe)){(await this.Valor(p));}
if(from<0||from===p.Seat){return;}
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
if(p.Role===Role.None||!Roles.Get(p.Role).Female){return false;}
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
if(p.Role===Role.LaoGui&&p.RoleUp&&hand.length>0&&others.length>0&&(await this.Want(p,Skill.YiZhi,"將最多 2 張手牌作為一人的情報？",(-1)))){
let t=this.P[(await this.AskTarget(p.Seat,others,Skill.YiZhi,"遺志：選擇一位玩家，你的手牌將成為他的情報"))];
for(let c of $it((await this.PickCards(p,hand,1,Math.min(2,hand.length),Skill.YiZhi,"遺志：選擇最多 2 張手牌，作為"+$s(t.Name)+"的情報",true)))){
$C.remove(this.limbo,c);
$C.remove(hand,c);
if(t.Alive){(await this.Gain(t,c,p.Seat,p.Seat,false));}
else {this.discard.push(c);}
}
}
for(let q of $it($L.ToList($L.Where(this.InOrder(p.Seat),((x)=>x.Is(Role.Tuxedo)))))){
if(hand.length===0||p.Role===Role.None||!Roles.Get(p.Role).Male||!(await this.WantLimit(q,Skill.QingDi,"收走"+$s(p.Name)+"的全部手牌（"+hand.length+" 張）？",p.Seat))){continue;}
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
if(h.length>0&&!p.LimitUsed&&(await this.WantLimit(p,Skill.BuShu,"先多檢視一人的手牌？",(-1)))){
let see=this.P[(await this.AskTarget(p.Seat,h,Skill.BuShu,"部屬：要檢視誰的手牌？"))];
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
 async Guard(p,f){
if(f!==Func.Lock&&f!==Func.Lure||!p.Is(Role.Perfume)){return;}
(await this.Show(p,Skill.GongShou,(-1)));
(await this.DrawCards(p,2));
(await this.PutBack(p,1,Skill.GongShou));
}
 async OfferSword(p){
if(!p.Is(Role.DaoFeng)){return;}
let t=this.LockTargets(p);
if(t.length===0||(await this.AskOne(p.Seat,AskKind.Skill,this.YesNo(),1,"亮劍：抽牌之前，指定一人被鎖定？",Skill.LiangJian)).OptionId!==0){return;}
$C.setAdd(this.turnUsed,Skill.LiangJian);
(await this.Push(p.Seat,null,Func.Lock,Skill.LiangJian,(await this.AskTarget(p.Seat,t,Skill.LiangJian,"亮劍：要鎖定誰？")),true));
(await this.RunStack(Engine_Stage.Main));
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
let to=this.transit.Target;
if(to>=0&&to!==taker.Seat&&this.P[to].Is(Role.EMei)&&(await this.Want(this.P[to],Skill.JiZhong,"抽 1 張牌，並燒毀"+$s(taker.Name)+"面前的 1 張情報？",taker.Seat))){
(await this.DrawCards(this.P[to],1));
if(taker.Intel.length>0){(await this.BurnCard(this.P[to],taker,(await this.PickCards(this.P[to],taker.Intel,1,1,Skill.JiZhong,"計中計：選擇要燒毀的情報",false,taker.Seat))[0],Skill.JiZhong));}
}
}
 async Caught(seat){
let taker=this.P[seat];
let c=this.transit.Card;
(await this.Receive(seat));
let other=$L.ToList($L.Where(this.discard,((x)=>Card.Tint(x)!==Card.Tint(c))));
if(!taker.Is(Role.EMei)||other.length===0||!(await this.WantLimit(taker,Skill.MouLiMou,"從棄牌堆拿 1 張不同顏色的牌作為自己的情報？",(-1)))){return;}
let got=(await this.PickCards(taker,other,1,1,Skill.MouLiMou,"謀裡謀：從棄牌堆選擇 1 張作為自己的情報",false,(-1)))[0];
$C.remove(this.discard,got);
(await this.Gain(taker,got,(-1),(-1),false));
}
 async AfterAny(p,from){
if(p.Is(Role.SteelK)){
(await this.Show(p,Skill.YanHu,(-1)));
(await this.Flip(p,false));
}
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
p.Plotted=false;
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
if((await this.AskOne(p.Seat,AskKind.Skill,this.YesNo(),1,$s(Names.Of$5(s))+"："+$s(text),s,target)).OptionId!==0){return false;}
(await this.Show(p,s,target));
return true;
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
 async PutBack(p,n,s){
if(p.Hand.length===0){return;}
let back=(await this.PickCards(p,p.Hand,Math.min(n,p.Hand.length),Math.min(n,p.Hand.length),s,"選擇 "+Math.min(n,p.Hand.length)+" 張手牌放回牌庫頂"+$s((n>1?"（後選的在最上面）":"")),true));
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
let cards=(await this.PickCards(p,black,1,max,s,"選擇要放置的黑色手牌（最多 "+max+" 張）",true));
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
const Engine_Stage=$enum({Main:0,Declare:1,Arrive:2});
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
return !this.Cancelled&&!this.Firm&&this.As!==Func.None&&(skill||this.Skill===Skill.None);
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
 Reversed=false;
 FaceUp=false;
 Back=false;
 Swapped=false;
 Mode=0;
 Known=new Set([]);
}
class GameVersion{
 static Number="2.9";
 static Date="2027-01-01";
 static get Text(){
return "v"+$s("2.9");
}
}
const SeatKind=$enum({Open:0,Human:1,Ai:2});
const AiLevel=$enum({Easy:0,Normal:1,Hard:2,Mad:3});
const Ev=$enum({GameStart:0,TurnStart:1,Draw:2,Reshuffle:3,PlayCard:4,Negated:5,Fizzle:6,Locked:7,Lured:8,Intercepted:9,Returned:10,Decoded:11,Burned:12,ProbeResult:13,ChaosStart:14,Declare:15,Move:16,Refuse:17,Receive:18,Death:19,OutOfIntel:20,GameOver:21,TurnEnd:22,Prepare:23,RoleSet:24,Mulligan:25,Skill:26,Shift:27,Flip:28,Unmask:29,Peek:30,Rescue:31,Reveal:32,Swap:33,Unveil:34,TakeId:35,Reroll:36,Replaced:37,Transferred:38,DocRead:39});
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
 PickFaction=false;
 Time=0;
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
 static Version="2.9";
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
l.Send($init(new Msg(),$o1=>{$o1.Kind="hello";$o1.Name=this.name;$o1.Token=this.token;$o1.Version="2.9";}));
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
 All:()=>[Roles.R(Role.LaoGui,"老鬼",Gender.Female,true,"就計：被試探或鎖定時，可翻開此角色，然後抽 2 張牌。\n城府：被試探時可隱瞞身份，任選牌上的一項行動。\n遺志：死亡時，可將最多 2 張手牌作為一人的情報。\n犧牲（限定）：放 1 張黑色手牌到自己面前，然後抽 1 張牌。","死亡時，手牌有 3 張以上紅色"),Roles.R(Role.Coder,"譯電員",Gender.Female,true,"速譯：情報傳遞時，可翻開此角色，檢視傳遞中的情報並抽 1 張牌。\n洞悉：有人使用破譯或識破時，蓋伏此角色。\n加密（限定）：自己回合傳出情報前，這回合你傳的情報不能被截獲、調包、轉移或破譯。","獲得 3 張以上藍色情報"),Roles.R(Role.LaoQiang,"老槍",Gender.Male,true,"就計：被試探或鎖定時，可翻開此角色，然後抽 2 張牌。\n合謀：出牌階段，與一人互看身份牌（每次翻開後一次）。若他是潛伏角色，可再放 1 張黑色手牌到自己面前，把雙方的角色都蓋伏。\n攤牌（限定）：出牌階段，與一人同時翻開身份牌。","獲得 3 張以上紅色情報"),Roles.R(Role.HuangQue,"黃雀",Gender.Female,true,"潛藏伏擊：出牌階段，翻開此角色，將另一人的 1 張情報放回牌庫頂。\n黃雀在後：其他玩家死亡時，可在一人面前放置最多 2 張黑色情報。\n螳螂捕蟬（限定）：他人回合傳遞情報時，指定一人視為被鎖定。","潛伏戰線與軍情局各至少一人死亡"),Roles.R(Role.ShanLing,"閃靈",Gender.Female,true,"狙擊：翻開此角色，將另一人最多 3 張情報置入棄牌堆。\n點射（限定）：燒毀場上任意 1 張情報。","親手讓一位沒有紅藍情報的玩家死亡"),Roles.R(Role.Beauty,"大美女",Gender.Female,false,"精明：抽牌階段改為抽 3 張牌。\n愛情：出牌階段，翻開身份牌，燒毀場上最多 3 張黑色情報。\n仇恨（限定）：自己回合傳出情報後，棄掉全部手牌，將自己的 1 張黑色情報移到一名男性面前。","男性角色達成勝利條件時，你的黑色情報不超過 1 張"),Roles.R(Role.XiaoBai,"小白",Gender.Both,false,"喬裝：同時視為男性與女性。\n收買：出牌階段，交給一人 4 張手牌，獲得他面前的 1 張情報。\n出賣（限定）：出牌階段，棄掉自己面前 2 張紅藍情報，獲得另一人面前的 1 張情報。","你第一個死亡，或潛伏戰線與軍情局其中一方全滅"),Roles.R(Role.Chief,"情報處長",Gender.Male,false,"隔牆有耳：使用試探時，抽 2 張牌，然後將 1 張手牌放回牌庫頂。\n偷龍轉鳳：情報傳到你面前時，可將該情報與牌庫頂第一張牌調換（每次傳遞一次）。\n鑿壁偷光（限定）：發動偷龍轉鳳時，先看牌庫頂最多 5 張，挑 1 張來調換。","獲得 3 張以上紅色情報"),Roles.R(Role.Killer,"職業殺手",Gender.Male,false,"連擊：有人獲得你傳出的黑色情報時，抽 2 張牌，然後可在他面前再放置 1 張黑色情報。\n預謀：你的密電牌可以當作鎖定使用。\n冷血（限定）：出牌階段，這回合你的所有手牌都能當作鎖定，而且不能被無效。","親手讓另一人成為第二位或以後死亡的玩家"),Roles.R(Role.Tuxedo,"禮服蒙面人",Gender.Male,false,"英雄：獲得黑色情報時，可抽 3 張牌，然後將 1 張手牌放回牌庫頂。\n救美：一位女性死亡時，可翻開身份牌，燒毀她面前所有黑色情報來拯救她。\n情敵（限定）：一名男性死亡時，收走他的全部手牌。","一位女性達成勝利條件"),Roles.R(Role.QiBai,"柒佰",Gender.Male,false,"敏銳：可在他人回合使用鎖定。\n聯動：成功使用鎖定時，抽 3 張牌，然後將 1 張手牌分給另一人。\n風度：你達成勝利條件時，選擇一位女性一同勝利。\n變裝（限定）：將 1 張直達牌當作鎖定使用，不能被無效。","獲得 5 張以上紅藍情報"),Roles.R(Role.DaoFeng,"刀鋒",Gender.Male,false,"亮劍：回合開始、抽牌之前，可指定一人被鎖定。\n嗜血：其他玩家死亡時，可抽 4 張牌，然後將 1 張手牌分給另一人。\n殺意（限定）：自己回合，將 1 張黑色手牌當作直達傳出。","潛伏戰線與軍情局各至少一人死亡"),Roles.R(Role.LiuJie,"六姐",Gender.Female,false,"拷問：成功試探一人時，可抽取他的 1 張手牌。\n搜取：有玩家死亡時，檢視他的手牌，可拿 1 張加入手牌或作為自己的情報。\n嚴刑（限定）：你的試探讓人抽牌或棄牌時，棄掉他的全部手牌。","獲得 6 張以上情報"),Roles.R(Role.XiaoMaGe,"小馬哥",Gender.Male,false,"英雄本色：獲得黑色情報時，抽 2 張牌，然後可在一人面前放置 1 張黑色情報。\n殺身成仁（限定）：獲得第 3 張黑色情報時，先發動英雄本色，判定勝利之後才判定死亡。","潛伏戰線與軍情局各至少一人死亡"),Roles.R(Role.JiuJiu,"怪盜九九",Gender.Male,false,"陰謀：有人獲得你傳出的黑色情報時，可抽取任意一人的 1 張手牌。\n陽謀：你獲得別人傳出的黑色情報時，可檢視一人的手牌，然後隨機抽取 1 張。\n詭計（限定）：出牌階段，將自己面前的 1 張紅藍情報收回手牌。","手牌達到 10 張以上"),Roles.R(Role.Beret,"貝雷帽",Gender.Male,false,"換日：你的黑色手牌可以當作鎖定使用。\n偷天：有人獲得你傳出的黑色情報時，可將他面前的 1 張情報收進手牌。\n逆轉（限定）：有人獲得你傳出的情報時，將他面前的 1 張紅藍情報移到自己面前。","手牌集齊 3 張紅色與 3 張藍色"),Roles.R(Role.Viper,"蝮蛇",Gender.Male,false,"聲東擊西：情報傳遞時，可蓋伏此角色，視為使用調虎離山。\n彈藥無限：沒有手牌時，可翻開此角色並抽 2 張牌。\n合金裝備（限定）：這回合你不會因為黑色情報死亡；回合結束時，燒毀你這回合獲得的黑色情報。","有人達成勝利條件時沒有玩家死亡（你奪走勝利，獨自獲勝）"),Roles.R(Role.BlackRose,"黑玫瑰",Gender.Female,true,"血染玫瑰：出牌階段，翻開此角色並指定一人，展示牌庫頂兩張牌。其中有黑色時，可在他面前放置最多 3 張黑色情報；否則最多 1 張。\n黑色之吻（限定）：自己回合，將 1 張黑色手牌當作直達傳出，對方視為被鎖定。","親手讓一位有 3 張以上紅藍情報的玩家死亡"),Roles.R(Role.EMei,"峨眉峰",Gender.Male,true,"截上截：他人回合傳遞情報時，可翻開此角色，將傳遞中的情報作為你的情報。\n計中計：有人截獲或調包直達給你的情報時，可抽 1 張牌，並燒毀他面前的 1 張情報。\n謀裡謀（限定）：你截獲情報後，從棄牌堆拿 1 張不同顏色的牌作為自己的情報。","獲得 3 張以上藍色情報"),Roles.R(Role.LaoJin,"老金",Gender.Male,true,"棄卒保帥：你的牌被識破時，可翻開此角色，抽 6 張牌，再將 2 張手牌依任意順序放回牌庫頂。\n釜底抽薪：獲得黑色情報時，可再放 1 張黑色情報到自己面前並蓋伏此角色，然後在任意位玩家面前各放置 1 張情報。\n天衣無縫（限定）：出牌階段，這回合你使用的牌立即生效，其他人不能回應。","手牌集齊 3 張紅色與 3 張藍色"),Roles.R(Role.FuPing,"浮萍",Gender.Female,true,"先機：翻開此角色，抽取另一人最多 3 張手牌，然後他抽 1 張牌。\n後著：死亡時，可檢視另一人的手牌，將其中 1 張放到一人面前。\n部屬（限定）：發動後著時，先多檢視一人的手牌。","成為第二位或以後死亡的玩家"),Roles.R(Role.DaiLi,"戴笠",Gender.Male,false,"笑裡藏刀：其他玩家獲得你傳出的紅藍情報時，可在他面前放置 1 張黑色情報。\n運籌帷幄：獲得情報時，可抽 1 張牌。\n咄咄逼人（限定）：你的試探讓人抽牌或棄牌時，在他面前放置最多 2 張黑色情報。","獲得 3 張以上藍色情報"),Roles.R(Role.Holmes,"福爾摩斯",Gender.Male,false,"揭露：情報傳到你時，可棄 1 張手牌，翻開傳遞中的情報；若為黑色，抽 2 張牌。\n真相：有人使用試探時，先檢視該試探。\n細節（限定）：獲得黑色情報時，可從手牌再放 1 張情報到自己面前。","獲得 3 張以上紅色情報"),Roles.R(Role.Perfume,"致命香水",Gender.Female,false,"攻守兼備：使用鎖定或調虎離山時，抽 2 張牌，然後將 1 張手牌放回牌庫頂。\n臨危受命：其他玩家死亡、翻開身份牌前，可將你的身份牌移出遊戲，取得他的身份牌。\n急中生智（限定）：將自己面前的 1 張情報當作任意功能牌使用（試探除外）。","無（只能靠臨危受命換身份獲勝）"),Roles.R(Role.SteelK,"鋼鐵特工K",Gender.Male,true,"警覺：有人使用卡牌時，可翻開此角色，視為使用識破。\n掩護：獲得情報時，蓋伏此角色。\n反擊（限定）：有人使用識破時，使它無效，並將那張牌收進手牌。","手牌集齊 4 張識破")],
 limits:()=>[Skill.XiSheng,Skill.JiaMi,Skill.TanPai,Skill.TangLang,Skill.DianShe,Skill.ChouHen,Skill.ChuMai,Skill.ZaoBi,Skill.LengXue,Skill.QingDi,Skill.BianZhuang,Skill.ShaYi,Skill.YanXing,Skill.ShaShen,Skill.GuiJi,Skill.NiZhuan,Skill.HeJin,Skill.HeiWen,Skill.MouLiMou,Skill.TianYi,Skill.BuShu,Skill.DuoDuo,Skill.XiJie,Skill.JiZhi,Skill.FanJi],
 TurnSkills:()=>[Skill.LiangJian,Skill.TouLong]});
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
return "潛伏戰線 "+this.Lurker+"　軍情局 "+this.Bureau+$s((this.Bystander>0?"　打醬油的 "+this.Bystander:""));
}
}
$lazy(Variant,{
 All:()=>[Variant.V("4 人",1,1,2),Variant.V("4 人簡易",2,2,0),Variant.V("5 人",2,2,1),Variant.V("6 人",2,2,2),Variant.V("6 人簡易",3,3,0),Variant.V("7 人標準",3,3,1),Variant.V("7 人",2,2,3),Variant.V("8 人",3,3,2),Variant.V("9 人",3,3,3)]});
class Room{
 static DefaultPort=47800;
 static ResponseSeconds=10;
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
 roles=false;
 mixed=false;
 supply=false;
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
 Preset(v,useRoles,mix,sup,tm,pf,pr){
if(v>=0&&v<Variant.All.length){this.variant=v;}
this.roles=useRoles;
this.mixed=mix&&this.LoadMixed!=null;
this.supply=sup;
this.time=Math.max(0,Math.min(Room.Times.length-1,tm));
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
if(x.M.Version!=="2.9"){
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
else {if(x.M.Kind==="supply"){
this.supply=x.M.Value===1;
this.SendLobby(null);
}
else {if(x.M.Kind==="time"){
this.time=Math.max(0,Math.min(Room.Times.length-1,x.M.Value));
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
}}}}}}}}}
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
for(let i=0;i<this.seats.length;i++){if(only==null||this.seats[i]===only){this.Send(this.seats[i],$init(new Msg(),$o1=>{$o1.Kind="lobby";$o1.Seat=i;$o1.Lobby=l;$o1.Text=text;$o1.Value=this.variant;$o1.Value2=this.roles?1:0;$o1.Mixed=this.mixed;$o1.Supply=this.supply;$o1.Time=this.time;$o1.PickFaction=this.pickFaction;$o1.PickRole=this.pickRole;$o1.WantFaction=this.seats[i].WantFaction;$o1.WantRole=this.seats[i].WantRole;}));}}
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
this.seats[i].Sub=this.seats[i].Idle=false;
this.seats[i].Brain=new AiBrain(i,this.seats[i].Kind===SeatKind.Ai?this.seats[i].Level:Room.SubstituteLevel,new Random(this.rng.Next()));
}
this.paused=false;
this.engine=$init(new Engine(ps,deck,this,this.rng,Variant.All[this.variant],this.roles),$o1=>{$o1.Supply=this.supply;});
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
if(this.single){this.React(e);}
if(e.Type===Ev.GameOver){return;}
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
else {if(q.Timeout>0){q.Timeout=10;}
else {
q.Timeout=Room.Times[this.time][q.Kind===AskKind.Main?0:q.Kind===AskKind.Role||q.Kind===AskKind.Mulligan?2:1];
q.Auto=q.Timeout>0;
if(q.Auto&&s.Idle){q.Timeout=Math.min(q.Timeout,10);}
}}
if(s.Auto){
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
let clock=0;
let w=Stopwatch.StartNew();
let lastT=0;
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
for(let q of $it(asks)){
let s=this.seats[q.Seat];
if(q.Timeout===0||s.Pending!==q){continue;}
if(s.Shown){s.Elapsed+=dt;}
else {s.Unshown+=dt;}
if(s.Elapsed>q.Timeout+1.5||s.Unshown>30){
s.Pending=null;
let late=$init(new Answer(),$o1=>{$o1.AskId=q.Id;$o1.OptionId=(-1);});
if(q.Auto){
s.Idle=true;
late=s.Brain.Decide(q,this.engine.ViewFor(q.Seat));
late.AskId=q.Id;
if(!Engine.Valid(q,late)){late=AiBrain.Fallback(q);}
}
$ds(this.answers,q.Seat,late);
this.Send(s,$init(new Msg(),$o1=>{$o1.Kind="askdone";$o1.Value=q.Id;}));
}
}
}
return this.answers;
}
 replies=[];
 life=Stopwatch.StartNew();
 rival=(-1);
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
if(this.replies.length===0){return;}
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
if(s.Pending.Auto||x.M.Answer.OptionId>=0){s.Idle=false;}
s.Pending=null;
$ds(this.answers,i,x.M.Answer);
break;
case "takeover":
if(s.Host){this.TakeOver();}
break;
case "emote":
this.Say(i,x.M.Value);
break;
}
}
 Rejoin(x){
let s=$L.FirstOrDefault(this.seats,((q)=>q.Kind===SeatKind.Human&&!q.Host&&q.Token===x.M.Token&&!$T.String_IsNullOrEmpty(q.Token)));
if(s==null){
let n=Room.Clean(x.M.Name);
let gone=$L.ToList($L.Where(this.seats,((q)=>q.Kind===SeatKind.Human&&!q.Host&&q.Link==null)));
s=($L.FirstOrDefault(gone,((q)=>q.Name===n))??$L.FirstOrDefault(gone,((q)=>$T.String_StartsWith(q.Name,n))));
if(s!=null&&x.M.Version==="2.9"){s.Token=x.M.Token;}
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
s.Idle=false;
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
 Times:()=>[[0,0,0],[60,20,30],[30,10,15]]});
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
 Idle=false;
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
 static Hurry=false;
 static Run(ms,f,ease=true){
let g=ease?(((x)=>f(x<0.5?4*x*x*x:1-Math.pow((-2)*x+2,3)/2))):f;
let t=$init(new Anim_T(),$o1=>{$o1.Ms=Math.max(1,ms/Settings.Speed);$o1.F=g;$o1.W=Stopwatch.StartNew();$o1.Done=new TaskCompletionSource();});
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
MessageBox.Show("發生未預期的錯誤，詳細內容已寫入：\n"+$s(App.LogFile)+"\n\n"+$s(e.Exception.Message),"諜戰情報",MessageBoxButton.OK,MessageBoxImage.Warning);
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
class MainWindow extends Window{
 host=$init(new Grid(),$o1=>{$o1.Width=1440;$o1.Height=860;$o1.ClipToBounds=true;});
 Show(page){
let old=this.host.Children.Count>0?$as(this.host.Children[0],$T.IDisposable):null;
this.host.Children.Clear();
this.host.Children.Add(page);
if(old!=null){$T.IDisposable_Dispose(old);}
}
 OnClosed(e){
Session.Leave();
super.OnClosed(e);
}
 constructor(){super();this.Title="諜戰情報　"+$s(GameVersion.Text);
this.Width=1300;
this.Height=815;
this.MinWidth=900;
this.MinHeight=560;
this.WindowStartupLocation=WindowStartupLocation.CenterScreen;
this.Background=Theme.Ink;
this.FontFamily=Theme.Font;
this.Foreground=Theme.Paper;
this.Content=$init(new Viewbox(),$o1=>{$o1.Child=this.host;$o1.Stretch=Stretch.Uniform;});
this.Show(new MenuPage(null));}
}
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
return CardArt.Img("back",(()=>(CardArt.Picture("牌背")??CardArt.DrawBack())),width);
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
 static Picture(name){
for(let ext of $it([".png",".jpg"])){try{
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
Theme.At(Theme.Center(Theme.Text(Names.Of$4(f),30,Theme.Paper,true),200),0,225,g);
return g;
}
 static RoleFallback(r){
let g=$init(new Canvas(),$o1=>{$o1.Width=200;$o1.Height=300;$o1.Background=Theme.B("#141C22");});
Theme.At(CardArt.Avatar(Theme.BrassDark,130),35,50,g);
Theme.At(Theme.Center(Theme.Text(Names.Of$6(r),30,Theme.Paper,true),200),0,225,g);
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
let tt=Theme.Text(Names.Of$2(c.Trans),18,Theme.InkText,true);
tt.Margin=new Thickness(4,0,0,0);
sp.Children.Add(tt);
tag.Child=sp;
Theme.At(tag,4,44,g);
if(c.Func===Func.Probe){
let t=Theme.Text(Names.Describe(c),14.5,Theme.Paper,true);
t.LineHeight=20;
t.Margin=new Thickness(7,4,4,4);
Theme.At($init(new Border(),$o1=>{$o1.Child=t;$o1.Width=172;$o1.Background=Theme.B("#CC0B1220");}),14,128,g);
}
Theme.At(Theme.Center(Theme.Text(Names.Intel$1(c),17,Theme.Paper,true),200),0,273,g);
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
Theme.At(Theme.Center(Theme.Text(Names.Of$3(f),f===Faction.None?30:40,Theme.Paper,true),200),0,190,g);
Theme.At(Theme.Center(Theme.Text(f===Faction.Lurker?"集滿 3 張紅色情報":f===Faction.Bureau?"集滿 3 張藍色情報":f===Faction.Bystander?"完成機密任務":"由致命香水取走",18,Theme.Paper),200),0,250,g);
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
class CodexPage extends Canvas{
 list=new Canvas();
 detail=new Canvas();
 now=Role.LaoGui;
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
CodexPage.Way(p,s,"潛伏戰線勝利",s.Count(Faction.Lurker,[WinWay.Faction]),s.Count(Faction.Lurker,[WinWay.MateFaction]),Theme.Red);
CodexPage.Way(p,s,"軍情局勝利",s.Count(Faction.Bureau,[WinWay.Faction]),s.Count(Faction.Bureau,[WinWay.MateFaction]),Theme.Blue);
CodexPage.Way(p,s,"機密任務",s.Count(null,[WinWay.Mission]),(-1),Theme.Brass);
CodexPage.Way(p,s,"共同獲勝",s.Count(null,[WinWay.Shared,WinWay.Escort]),(-1),Theme.Good);
CodexPage.Way(p,s,"最後倖存",s.Count(null,[WinWay.Last]),s.Count(null,[WinWay.MateLast]),Theme.Dim);
CodexPage.Way(p,s,"殲滅敵方",s.Count(null,[WinWay.Wipe]),s.Count(null,[WinWay.MateWipe]),Theme.Bad);
Theme.At(GamePage.RoleTextFit(r,490,17,300),20,366,this.detail);
let say=Theme.Text("點一下試聽角色台詞",14,Theme.Dim);
say.Width=490;
Canvas.SetBottom(say,(-688));
Canvas.SetLeft(say,22);
this.detail.Children.Add(say);
for(let i=0;i<Emotes.Names.length;i++){
let k=i;
Theme.At(Theme.Button(Emotes.Names[i],(()=>{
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
 constructor(close){super();this.Width=1440;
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
{let peek,rp,tp,gs,note;switch(e.Type){
case Ev.Prepare:
this.notes.clear();
this.marks.clear();
this.CloseEmotes();
this.CloseNote();
this.log.Children.Clear();
this.overPanel(null);
this.Log("遊戲開始",Theme.Brass,true);
break;
case Ev.RoleSet:
(await this.FxRoles(nv));
break;
case Ev.Reroll:
this.Log($s(who)+"重骰了角色",Theme.Paper);
Sound.Play("重骰");
if(this.panel==null){(await this.Banner($s(who)+"重骰了角色",420,Theme.Paper));}
break;
case Ev.Mulligan:
(await this.FxMulligan(e,who));
break;
case Ev.Skill:
this.Log($s(who)+"發動【"+$s(Names.Of$5(e.Skill))+"】"+$s((e.Target>=0&&e.Target!==e.Seat?"→ "+$s(tgt):"")),Theme.B("#C9A6F0"),true);
(await this.FxSkill(e,who));
break;
case Ev.Shift:
(await this.FxShift(e,who,tgt));
break;
case Ev.Flip:
this.Log($s(who)+$s((e.Flag?"翻開角色：":"蓋伏了角色："))+$s(Names.Of$6(e.Role)));
Sound.Play(e.Flag?"翻開角色":"蓋伏角色");
(await this.FxFlipBig(e.Flag?CardArt.Back(170):CardArt.RoleCard(e.Role,170),e.Flag?CardArt.RoleCard(e.Role,170):CardArt.Back(170),this.SeatPos(e.Seat),420));
break;
case Ev.Unmask:
this.Log($s(who)+"翻開身份牌："+$s(Names.Of$3(e.Factions[0])),Theme.Paper,true);
Sound.Play("翻開身份");
(await this.FxFlipBig(CardArt.Back(170),CardArt.Identity(e.Factions[0],170),this.SeatPos(e.Seat),800));
break;
case Ev.Peek:
this.Log($s(who)+"與"+$s(tgt)+"互相查看了身份牌",Theme.Paper);
if(e.Factions!=null){
let o=e.Seat===this.v.Me?1:0;
Sound.Play("翻開身份");
this.Log($s((o===1?tgt:who))+"的身份是"+$s(Names.Of$3(e.Factions[o]))+"（只有你知道）",Theme.Brass,true);
(await this.FxFlipBig(CardArt.Back(170),CardArt.Identity(e.Factions[o],170),this.SeatPos(o===1?e.Target:e.Seat),1300));
}
else {(await this.Bubble(e.Target,"互看身份",Theme.B("#6A4A8C"),500));}
break;
case Ev.Reveal:
if(e.Card==null){break;}
peek=e.Skill===Skill.ZhenXiang;
this.Log(peek?"你檢視了"+$s(tgt)+"的試探：猜測"+$s(Names.Of$3(e.Card.ProbeFaction))+"，猜中"+$s((e.Card.ProbeEffect===ProbeEffect.Draw?"抽 2":"棄 1")):"牌庫頂是"+$s(Names.Intel$1(e.Card))+"【"+$s(Names.Of$4(e.Card.Func))+"】，展示後放回",Theme.Glow$1(e.Card));
Sound.Play("抽牌");
(await this.FxFlipBig(CardArt.Back(170),CardArt.Front(e.Card,170),peek?this.SeatPos(e.Target):GamePage.DeckPos,peek?1500:900));
break;
case Ev.Replaced:
this.Log($s(who)+"調包：傳遞中的情報換成了"+$s(Names.Intel$1(e.Card))+"【"+$s(Names.Of$4(e.Card.Func))+"】",Theme.Glow$1(e.Card),true);
Sound.Play("交牌");
if(this.v.Transit==null){break;}
GamePage.Hide(this.transitEl);
rp=this.TransitPos(this.v.Transit.At);
(await Task.WhenAll([this.Fly(CardArt.FrontOrBack(this.v.Transit.Card,84),rp,GamePage.DiscardPos,620,1,0.85,0,70),this.Fly(CardArt.Front(e.Card,84),new Point(565,285),rp,620,1.3,1,0,(-70))]));
(await Anim.Wait(500));
break;
case Ev.Transferred:
this.Log($s(who)+"把情報轉移給"+$s(tgt)+"，"+$s(tgt)+"必須接收",Theme.Paper,true);
Sound.Play("傳出直達");
(await this.Bubble(e.Seat,"轉移！",Theme.BrassDark,480));
break;
case Ev.DocRead:
this.Log($s(who)+$s((e.Flag?"依公開文件抽 1 張牌":"看了公開文件，身份不符，不抽牌")),Theme.Dim);
(await this.Bubble(e.Seat,e.Flag?"抽 1 張":"不抽牌",Theme.BrassDark,480));
break;
case Ev.Swap:
this.Log($s(who)+"將傳遞中的情報與牌庫頂調換",Theme.Paper);
Sound.Play("交牌");
if(this.v.Transit==null){break;}
GamePage.Hide(this.transitEl);
tp=this.TransitPos(this.v.Transit.At);
(await Task.WhenAll([this.Fly(CardArt.FrontOrBack(this.v.Transit.Card,84),tp,GamePage.DeckPos,620,1,0.85,0,70),this.Fly(CardArt.FrontOrBack(e.Card,84),GamePage.DeckPos,tp,620,0.85,1,0,(-70))]));
break;
case Ev.Unveil:
this.Log("傳遞中的情報被翻開："+$s(Names.Intel$1(e.Card))+"【"+$s(Names.Of$4(e.Card.Func))+"】",Theme.Glow$1(e.Card),true);
Sound.Play("翻開角色");
if(this.v.Transit==null){break;}
GamePage.Hide(this.transitEl);
(await this.Flip(e.Card,this.TransitPos(this.v.Transit.At),84,2.1));
(await Anim.Wait(850));
break;
case Ev.TakeId:
this.Log($s(who)+"移除自己的身份牌，取得了"+$s(tgt)+"的身份牌",Theme.Paper,true);
Sound.Play("翻開身份");
if(e.Factions!=null){
this.Log("你現在的身份是"+$s(Names.Of$3(e.Factions[0]))+"（只有你知道）",Theme.Brass,true);
(await this.FxFlipBig(CardArt.Back(170),CardArt.Identity(e.Factions[0],170),this.SeatPos(e.Target),1500));
}
else {(await this.Fly(CardArt.Back(110),this.SeatPos(e.Target),this.SeatPos(e.Seat),800,1,0.6,360,80));}
break;
case Ev.Rescue:
this.Log($s(who)+"拯救了"+$s(tgt)+"，燒毀 "+e.Count+" 張假情報",Theme.Good,true);
Sound.Play("救援");
(await Task.WhenAll([this.Ring(this.SeatPos(e.Target),Theme.Good,330,700),this.Bubble(e.Target,"獲救！",Theme.Good,900)]));
break;
case Ev.GameStart:
(await this.FxStart(e,nv));
break;
case Ev.TurnStart:
this.Log("— "+$s(who)+"的回合 —",Theme.Brass,true);
Sound.Play("回合開始");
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
Sound.Play("洗牌");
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
Sound.Play("失效");
(await this.FadeCenter(GamePage.StackCard(null,e.Func,e.Skill,this.v.Seats[e.Seat].Role,116),"沒有生效"));
break;
case Ev.Locked:
this.Log($s(tgt)+"被鎖定，本回合傳到就必須接收",Theme.Paper);
Sound.Play("鎖定");
(await this.FxIconTo(Func.Lock,e.Target,"鎖定！"));
break;
case Ev.Lured:
this.Log($s(tgt)+"被調虎離山，不參與這次傳遞",Theme.Paper);
Sound.Play("調虎離山");
(await this.FxLure(e.Target));
break;
case Ev.Intercepted:
this.Log($s(who)+"截獲了這份情報！",Theme.Paper);
Sound.Play("截獲");
(await this.FxIntercept(e,nv));
break;
case Ev.Returned:
this.Log($s(who)+"退回情報，改為反方向",Theme.Paper);
Sound.Play("退回");
(await this.FxReturn());
break;
case Ev.Decoded:
gs=e.Count>0?"猜"+$s(Names.Of((e.Count-1)))+"色，":"";
this.Log(e.Card!=null&&e.Seat===this.v.Me?"你"+$s(gs)+"破譯了情報："+$s(Names.Intel$1(e.Card)):$s(who)+$s(gs)+"破譯並查看了情報",Theme.Paper);
Sound.Play("破譯");
(await this.FxDecode(e));
break;
case Ev.Burned:
this.Log($s(who)+"燒毀了"+$s((e.Seat===e.Target?"自己":tgt))+"面前的 1 張"+$s((e.Card!=null?Names.Intel$1(e.Card):"情報")),Theme.Paper);
Sound.Play("燒毀");
(await this.FxBurn(e));
break;
case Ev.ProbeResult:
(await this.FxProbe(e,who,tgt));
(await this.FxExposed(e,nv,who,tgt));
break;
case Ev.ChaosStart:
this.Log("真偽莫辨：翻出 "+e.Count+" 張牌，每人隨機獲得一張",Theme.Paper);
Sound.Play("真偽莫辨");
(await this.FxChaos(e.Count));
this.chaosLeft=e.Count;
break;
case Ev.Declare:
(await this.FxDeclare(e,nv,who,tgt));
break;
case Ev.Move:
if(e.Seat===e.Target){break;}
Sound.Play("傳到下家");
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
this.Log($s(who)+"不接收");
Sound.Play("拒收");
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
this.Log($s(who)+"傳不出情報，輸掉遊戲",Theme.Bad,true);
Sound.Play("輸掉");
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
let b=$init(new Border(),$o1=>{$o1.Child=t;$o1.Background=Theme.B("#E00E141A");$o1.Width=1140;$o1.Padding=new Thickness(0,14,0,18);});
let q=this.Put(b,new Point(570,285));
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
let t=Theme.Text(text,22,Theme.Paper,true);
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
let q=this.Put(e,new Point(565,285));
let t=this.Put(Theme.Text(text,26,Theme.Bad,true),new Point(565,397));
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
Sound.Play("開局");
let shade=$init(new Rectangle(),$o1=>{$o1.Width=1140;$o1.Height=860;$o1.Fill=Theme.B("#D00E141A");});
this.fx.Children.Add(shade);
let back=this.Put(CardArt.Back(230),new Point(565,350));
(await Anim.Wait(350));
(await Anim.Run(200,((x)=>back.ScaleX(1-x,1))));
back.Kill();
let id=this.Put(CardArt.Identity(nv.Identity,230),new Point(565,350));
(await Anim.Run(200,((x)=>id.ScaleX(x,1))));
this.Put(Theme.Text("你的身份："+$s(Names.Of$3(nv.Identity))+"（請保密）",30,Theme.Paper,true),new Point(565,560));
if(nv.Identity===Faction.Bystander){this.Put(Theme.Text("機密任務："+$s(Roles.Get(nv.Seats[nv.Me].Role).Mission),24,Theme.Brass,true),new Point(565,610));}
(await Anim.Wait(nv.Identity===Faction.Bystander?3200:1900));
this.fx.Children.Clear();
let deal=[];
for(let r=0;r<3;r++){for(let i=0;i<nv.Seats.length;i++){
let s=i;
deal.push(GamePage.Later((r*nv.Seats.length+i)*60,(()=>this.Fly(CardArt.Back(60),GamePage.DeckPos,s===nv.Me?this.HandCenter():this.SeatPos(s),320))));
}}
Sound.Play("洗牌");
(await Task.WhenAll(deal));
this.Log("由"+$s(this.NameOf(e.Seat))+"先開始");
}
 async FxDraw(e,who){
this.Log(e.Count===0?"牌庫和棄牌堆都空了，"+$s(who)+"沒有牌可抽":$s(who)+"抽了 "+e.Count+" 張牌");
if(e.Count===0){return;}
Sound.Play("抽牌");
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
this.Log($s(who)+$s((hit!=null?"對"+$s(this.NameOf(hit.Seat))+"的【"+$s(Names.Of$4(hit.Func))+"】使用【識破】":e.Target>=0&&!ex?"對"+$s((e.Target===e.Seat?"自己":tgt))+"使用"+$s(nm):"使用"+$s(nm))),Theme.Paper);
if(e.Skill!==Skill.None&&e.Func!==Func.None){(await this.FxSkill(e,who));}
Sound.Play("出牌");
let h;
if(e.Seat===this.v.Me&&e.Card!=null&&$C.tryGet(this.handEl,e.Card.Id,{get v(){return h;},set v($){h=$;}},null)){GamePage.Hide(h);}
let from=e.Seat===this.v.Me?this.HandCenter():this.SeatPos(e.Seat),c=new Point(565,285);
let q=this.Put(GamePage.StackCard(e.Card,e.Func,e.Skill,role,200),from,0.3);
(await Anim.Run(360,((x)=>{
q.At(new Point(Anim.Lerp(from.X,c.X,x),Anim.Lerp(from.Y,c.Y,x)));
q.Scale(0.3+0.7*x);
})));
if(e.Func===Func.Probe){Sound.Play("試探");}
let ring=this.Ring(c,Theme.Brass,330,420);
if(e.Target>=0&&!ex&&e.Target!==e.Seat){(await this.Arrow(c,this.SeatPos(e.Target),Theme.Brass,e.Card!=null&&e.Func===Func.Probe?1100:480));}
else {if(hit!=null){
let t=this.Put($init(new Border(),$o1=>{$o1.Child=Theme.Text("識破第 "+hit.No+" 張："+$s(this.NameOf(hit.Seat))+"的【"+$s(GamePage.StackName(hit))+"】",24,Theme.Paper,true);$o1.Background=Theme.Bad;$o1.CornerRadius=new CornerRadius(6);$o1.Padding=new Thickness(14,4,14,6);}),new Point(565,463));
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
this.Log($s(tgt)+"的【"+$s(Names.Of$4(e.Func))+"】被識破，無效",Theme.Bad);
Sound.Play("識破");
let el;
let p=new Point(565,285);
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
let c=new Point(565,285);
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
let dir=p.X<465?(-1):1;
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
let p=new Point(565,285),to=this.IntelPos(e.Target);
let c=this.Put(CardArt.Front(e.Card,150),to,0.25);
(await Anim.Run(280,((x)=>{
c.Scale(0.25+0.75*x);
c.At(new Point(Anim.Lerp(to.X,p.X,x),Anim.Lerp(to.Y,p.Y,x)));
})));
let mask=new LinearGradientBrush(Colors.Transparent,Colors.Black,new Point(0,1),new Point(0,0));
c.E.OpacityMask=mask;
let rnd=new Random();
let fl=$L.ToList($L.Select($L.Range(0,7),((i)=>({X:(i-3)*24,P:rnd.NextDouble()*6,S:this.Put(CardArt.Icon(Func.Burn,i%2===0?Theme.B("#F08A24"):Theme.B("#E5482D"),74),p)}))));
let ash=$L.ToList($L.Select($L.Range(0,22),((i)=>({X:rnd.Next((-80),80),D:rnd.NextDouble()*0.6,S:this.Put($init(new Ellipse(),$o1=>{$o1.Width=6;$o1.Height=6;$o1.Fill=i%3===0?Theme.B("#F7B347"):Theme.Dim;$o1.Opacity=0;}),p)}))));
(await Anim.Run(1050,((x)=>{
let y=p.Y+100-200*x;
mask.GradientStops[0].Offset=Math.max(0,x*1.15-0.12);
mask.GradientStops[1].Offset=Math.min(1,x*1.15);
for(let f of $it(fl)){
f.S.At(new Point(p.X+f.X,y-10));
f.S.ScaleX(1,0.9+0.35*Math.sin(x*34+f.P));
f.S.Fade(x>0.85?(1-x)/0.15:1);
}
for(let a of $it(ash)){
let k=(x-a.D)/0.4;
if(k<0||k>1){
a.S.Fade(0);
continue;
}
a.S.Fade(1-k);
a.S.At(new Point(p.X+a.X+Math.sin(k*6)*12,y-30-110*k));
}
}),false));
}
 async FxSkill(e,who){
let limit=Roles.IsLimit(e.Skill);
Sound.Play(limit?"技能_限定":"技能_"+$s(Names.Of$5(e.Skill)));
let role=e.Role!==Role.None?e.Role:this.v.Seats[e.Seat].Role;
let band=this.Put($init(new Rectangle(),$o1=>{$o1.Width=1140;$o1.Height=250;$o1.Fill=Theme.B("#E60E141A");}),new Point(570,285));
let l1=this.Put($init(new Rectangle(),$o1=>{$o1.Width=1140;$o1.Height=4;$o1.Fill=Theme.Brass;}),new Point(570,160));
let l2=this.Put($init(new Rectangle(),$o1=>{$o1.Width=1140;$o1.Height=4;$o1.Fill=Theme.Brass;}),new Point(570,410));
let pic=this.Put(CardArt.RoleCard(role,190),new Point((-120),285));
let sp=new StackPanel();
sp.Children.Add(Theme.Text($s(who)+"・"+$s(Names.Of$6(role))+$s((limit?"・限定技能":"")),24,limit?GamePage.LimitText:Theme.Dim,true));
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
let c=new Point(565,285);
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
Sound.Play("翻開角色");
this.Log("所有人選定角色，潛伏角色先蓋伏");
(await this.Banner("角色就位",700,Theme.Brass));
}
 async FxMulligan(e,who){
this.Log($s(who)+"更換了全部手牌",Theme.Paper);
Sound.Play("換牌");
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
this.Log(e.To===Zone.Hand&&e.From===Zone.Intel?$s((e.Target===e.Seat?$s(who)+"收回自己面前的 ":$s(tgt)+"拿走"+$s(who)+"面前的 "))+$s(n)+$s(what):e.To===Zone.Hand?$s(tgt)+"獲得"+$s(who)+"的 "+$s(n):$s(who)+$s((e.From===Zone.Intel?"面前":""))+"的 "+$s(n)+$s((e.To===Zone.Deck?"放回牌庫頂":"進入棄牌堆"))+$s(what),Theme.Paper);
Sound.Play(e.To===Zone.Discard?"棄牌":"交牌");
let a=this.ZonePos(e.From,e.Seat),b=this.ZonePos(e.To,e.Target),m=new Point(565,285);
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
this.Log($s(tgt)+"宣稱：「"+$s(e.Text)+"」",Theme.Paper);
Sound.Play("試探_宣稱");
(await this.Bubble(e.Target,"「"+$s(e.Text)+"」",Theme.BrassDark,1100));
return;
}
if(e.Count===2){
this.Log($s(tgt)+"依試探結果抽 2 張牌",Theme.Paper);
Sound.Play("試探_宣稱");
(await this.Bubble(e.Target,"抽 2 張牌",Theme.BrassDark,700));
return;
}
if(e.Card==null){
this.Log($s(tgt)+"應棄 1 張牌，但沒有手牌",Theme.Paper);
Sound.Play("試探_宣稱");
(await this.Bubble(e.Target,"沒有手牌可棄",Theme.BrassDark,700));
return;
}
this.Log($s(tgt)+"依試探結果棄掉【"+$s(Names.Of$4(e.Card.Func))+"】（"+$s(Names.Of$1(e.Card))+"）",Theme.Paper);
Sound.Play("棄牌");
let b=this.Bubble(e.Target,"棄 1 張牌",Theme.BrassDark,700);
(await this.Fly(CardArt.Front(e.Card,116),e.Target===this.v.Me?this.HandCenter():this.SeatPos(e.Target),GamePage.DiscardPos,560,0.7,0.62,0,60));
(await b);
}
 static Learned(e,nv){
let l=nv.Seats[e.Target].Probes;
if(l==null||l.length===0){return Faction.None;}
let now=GamePage.Truth(l[l.length-1],nv);
return $L.Any($L.Take(l,l.length-1),((r)=>GamePage.Truth(r,nv)!==Faction.None))?Faction.None:now;
}
 static Truth(r,nv){
if(r.Unsure||r.Old){return Faction.None;}
let g=r.Guess;
if(r.Result!==ProbeResult.Claim){return g;}
return nv.Setup!=null&&nv.Setup[2]===0&&g!==Faction.Bystander?(g===Faction.Lurker?Faction.Bureau:Faction.Lurker):Faction.None;
}
 async FxExposed(e,nv,who,tgt){
let f=GamePage.Learned(e,nv);
if(f===Faction.None){return;}
let mine=e.Target===nv.Me;
let p=this.SeatPos(e.Target),c=new Point(570,305);
let ink=mine?Theme.Bad:f===Faction.Lurker?Theme.B("#FF6B70"):f===Faction.Bureau?Theme.B("#6FB1FF"):Theme.Brass;
this.Log(mine?"你的身份被"+$s(who)+"看穿了":"確定"+$s(tgt)+"是"+$s(Names.Of$3(f)),mine?Theme.Bad:Theme.Brass,true);
let dark=$init(new Rectangle(),$o1=>{$o1.Width=1140;$o1.Height=860;$o1.Fill=Theme.B("#0A0F14");$o1.Opacity=0;});
this.fx.Children.Add(dark);
let edge=$init(new Rectangle(),$o1=>{$o1.Width=1140;$o1.Height=860;$o1.Opacity=0;$o1.Fill=new RadialGradientBrush(Color.FromArgb(0,200,30,40),Color.FromArgb(230,150,16,28));});
if(mine){this.fx.Children.Add(edge);}
Sound.Play("試探");
let aim=this.Put(GamePage.Scope(ink,210),p,2.4);
(await Anim.Run(420,((x)=>{
dark.Opacity=0.74*x;
aim.Scale(2.4-1.5*x);
aim.Rot((-120)*(1-x));
aim.Fade(Math.min(1,x*1.6));
})));
let ring=this.Ring(p,ink,190,380);
(await Anim.Wait(130));
let back=this.Put(CardArt.Back(190),p,0.25);
(await Anim.Run(330,((x)=>{
back.At(GamePage.Lerp(p,c,x));
back.Scale(0.25+0.75*x);
back.Rot((-14)*(1-x));
aim.Fade(1-x);
})));
aim.Kill();
(await Anim.Run(120,((x)=>back.ScaleX(1-x,1))));
back.Kill();
Sound.Play("翻開身份");
let rays=this.Put(GamePage.Rays(ink,520),c,0.4);
let id=this.Put(CardArt.Identity(f,190),c);
let flash=$init(new Rectangle(),$o1=>{$o1.Width=1140;$o1.Height=860;$o1.Fill=ink;$o1.Opacity=0;});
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
Sound.Play("檔案蓋章");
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
return new Point(565+Math.cos(a)*110,285+Math.sin(a)*70);
}
 async FxDeclare(e,nv,who,tgt){
let t=Names.Of$2(e.Trans);
this.Log($s(who)+"傳出"+$s(t)+$s((e.Trans===Trans.Text?"："+$s(Names.Intel$1(e.Card)):e.Target>=0?"給"+$s(tgt):"")),Theme.Paper);
Sound.Play("傳出"+$s(t));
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
Sound.Play("接收_黑");
}
 async FxReceive(e,who){
let passed=e.Flag&&this.v.Transit!=null,fromChaos=!passed;
let a=passed?this.TransitPos(this.v.Transit.At):e.Target>=0?this.SeatPos(e.Target):new Point(565,285),b=this.IntelPos(e.Seat);
this.Log($s(who)+"獲得"+$s(Names.Intel$1(e.Card))+"【"+$s(Names.Of$4(e.Card.Func))+"】",Theme.Glow$1(e.Card),true);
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
Sound.Play("接收_"+$s(Names.Of(e.Card.Color)));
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
this.Log($s(who)+$s((e.Role!==Role.None?"（"+$s(Names.Of$6(e.Role))+"）":""))+"死亡，"+$s((e.Factions[0]===Faction.None?"身份牌已被致命香水取走":"身份是"+$s(Names.Of$3(e.Factions[0])))),Theme.Bad,true);
Sound.Play("死亡");
let red=$init(new Rectangle(),$o1=>{$o1.Width=1140;$o1.Height=860;$o1.Fill=new RadialGradientBrush(Color.FromArgb(0,160,20,30),Color.FromArgb(190,150,16,26));});
this.fx.Children.Add(red);
let fade=Anim.Run(1500,((x)=>red.Opacity=Math.sin(x*3.1415926535897931)),false);
(await this.FxStamp(e.Seat,"死亡"));
let p=this.SeatPos(e.Seat),c=new Point(565,285);
let id=this.Put(CardArt.Identity(e.Factions[0],170),p,0.2);
(await Anim.Run(360,((x)=>{
id.At(GamePage.Lerp(p,c,x));
id.Scale(0.2+0.8*x);
})));
this.Put($init(new Border(),$o1=>{$o1.Child=Theme.Text($s(who)+"的身份",22,Theme.Paper,true);$o1.Background=Theme.Ink;$o1.CornerRadius=new CornerRadius(6);$o1.Padding=new Thickness(14,4,14,6);}),new Point(565,427));
(await fade);
if(e.Role!==Role.None){
let rc=this.Put(CardArt.RoleCard(e.Role,170),new Point(665,285),0.2);
(await Anim.Run(260,((x)=>{
id.At(new Point(565-95*x,285));
rc.Scale(0.2+0.8*x);
})));
}
(await Anim.Wait(900));
}
 static CX=565;
 static CY=285;
 static HandY=654;
 static HandX=356;
 static HandW=774;
 static SeatTint(i){
return Theme.B(GamePage.Tints[i%GamePage.Tints.length]);
}
 seatLayer=new Canvas();
 midLayer=new Canvas();
 handLayer=new Canvas();
 uiLayer=new Canvas();
 fx=$init(new Canvas(),$o1=>{$o1.IsHitTestVisible=false;});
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
 notes=new Map([]);
 noteBox=null;
 Dispose(){
this.closed=true;
this.timer.Stop();
$evoff(App.Win,"PreviewKeyDown",$m(this,"Key"));
$evoff(Settings,"TextChanged",$m(this,"ApplyText"));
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
this.log.LayoutTransform=new ScaleTransform(Settings.TextScale,Settings.TextScale);
this.logView.ScrollToEnd();
if(this.v!=null&&!this.pumping&&this.panel==null){this.Render();}
else {if(this.v!=null&&!this.pumping){this.RefreshAsk();}}
}
 static SeatScale(n){
return Math.min(Settings.TextScale,n===7||n===9?1.14:1.2);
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
sp.Children.Add(Theme.Text("註記："+$s(this.v.Seats[seat].Name)+"（只有你看得到）",19,Theme.Brass,true));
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
this.noteBox=Theme.At(w,Math.max(10,Math.min(710,p.X-210)),Math.max(10,Math.min(360,p.Y-60)),this.top);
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
this.emoteMenu=Theme.At($init(new Border(),$o1=>{$o1.Child=sp;$o1.Background=Theme.Ink;$o1.BorderBrush=Theme.Brass;$o1.BorderThickness=new Thickness(2);$o1.CornerRadius=new CornerRadius(8);}),1145,56,this.top);
}
 async ShowEmote(seat,k){
if(this.closed||this.v==null||!this.v.Started||seat<0||seat>=this.v.Seats.length||k<0||k>=Emotes.Names.length){return;}
let r=this.v.Seats[seat].Role;
let text=Emotes.Text(r,k);
let hide=seat===this.v.Me&&!Session.Single&&!this.v.Seats[seat].RoleKnown;
Sound.Voice(Emotes.Voice(hide?Role.None:r,k));
this.Log($s(this.NameOf(seat))+"：「"+$s(text)+"」",Theme.B("#8FD6B0"));
let old;
if($C.tryGet(this.said,seat,{get v(){return old;},set v($){old=$;}},null)){this.talk.Children.Remove(old);}
let t=Theme.Text(text,19*Math.min(1.25,Settings.TextScale),Theme.InkText,true);
t.MaxWidth=250;
t.TextAlignment=TextAlignment.Center;
let b=$init(new Border(),$o1=>{$o1.Child=t;$o1.Background=Theme.Paper;$o1.BorderBrush=Theme.B("#2F7D5B");$o1.BorderThickness=new Thickness(3);$o1.CornerRadius=new CornerRadius(16);$o1.Padding=new Thickness(16,8,16,10);});
b.Measure(new Size(400,400));
let w=b.DesiredSize.Width,h=b.DesiredSize.Height;
let p=this.SeatPos(seat);
let x,y;
if(this.over!=null){
let cw=Math.min(140,1124/this.v.Seats.length);
x=(1140-this.v.Seats.length*cw)/2+(seat+0.5)*cw;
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
x=Math.max(w/2+4,Math.min(1136-w/2,x));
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
let has=$C.tryGet(this.marks,seat,{get v(){return m;},set v($){m=$;}},0);
let g=$init(new Grid(),$o1=>{$o1.Tag="note";$o1.Width=38;$o1.Height=54;$o1.Background=Brushes.Transparent;$o1.Cursor=Cursors.Hand;});
if(has){
let im=CardArt.Identity(m,32);
im.HorizontalAlignment=HorizontalAlignment.Left;
im.VerticalAlignment=VerticalAlignment.Bottom;
g.Children.Add(im);
g.Children.Add($init(new Border(),$o1=>{$o1.Child=Theme.Text("猜",12,Theme.InkText,true);$o1.Background=Theme.Paper;$o1.CornerRadius=new CornerRadius(3);$o1.Padding=new Thickness(3,0,3,1);$o1.HorizontalAlignment=HorizontalAlignment.Right;$o1.VerticalAlignment=VerticalAlignment.Top;}));
}
else {
g.Children.Add($init(new Rectangle(),$o1=>{$o1.Width=32;$o1.Height=48;$o1.Stroke=Theme.Line;$o1.StrokeThickness=1.5;$o1.StrokeDashArray=$init(new DoubleCollection(),$o2=>{$o2.Add(3);$o2.Add(2);});$o1.RadiusX=4;$o1.RadiusY=4;$o1.HorizontalAlignment=HorizontalAlignment.Left;$o1.VerticalAlignment=VerticalAlignment.Bottom;}));
let t=Theme.Text("標記\n身份",11.5,Theme.Dim);
t.Margin=new Thickness(4,0,0,9);
t.VerticalAlignment=VerticalAlignment.Bottom;
g.Children.Add(t);
}
$ev(g,"MouseLeftButtonUp",((o,e)=>{
if(this.choosing!=null){return;}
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
this.codex=new CodexPage($m(this,"CloseCodex"));
this.top.Children.Add(this.codex);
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
Theme.At(this.setBox,1151,672-h,this.uiLayer);
}
 OpenProbes(){
if(this.codex!=null||this.v==null||this.ask!=null&&this.ask.Timeout>0&&!this.ask.Auto){return;}
let sp=$init(new StackPanel(),$o1=>{$o1.Width=520;$o1.Margin=new Thickness(26,18,26,22);});
let l=this.AllProbes();
sp.Children.Add(Theme.Text("我的試探紀錄（"+l.length+" 次）",30,Theme.Brass,true));
sp.Children.Add(Theme.Text("只有發動和被試探的人看得到，【真相】看過的也會列出",16,Theme.Dim));
if(l.length===0){
let none=Theme.Text("目前還沒有和你有關的試探",20,Theme.Paper);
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
let g=$init(new Grid(),$o1=>{$o1.Width=1140;$o1.Height=860;$o1.Background=Theme.B("#D00E141A");});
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
this.codex=card?new HelpPage($m(this,"CloseCodex"),3,f):new HelpPage($m(this,"CloseCodex"));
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
Session.Leave();
App.Win.Show(new MenuPage(null));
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
this.CloseAsk();
if(m.Event.Type===Ev.GameOver){
this.CloseCodex();
Stats.Record(m.Event,m.View);
}
if(this.v==null){
this.v=m.View;
this.Render();
}
try{
(await this.Play(m.Event,m.View));
}catch($e){{let ex=$e;App.Log(ex);}}finally{
this.fx.Children.Clear();
}
if(this.closed){return;}
this.v=m.View;
this.Render();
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
if(this.ask==null||this.ask.Timeout<=0||this.paused){return;}
this.remain-=dt;
let s=Math.max(0,Math.trunc(Math.ceil(this.remain)));
this.clock.Text=$T.Int32_ToString(s);
this.clock.Foreground=s<=3?Theme.Bad:Theme.Brass;
if(s<=3&&s>0&&s<this.lastBeep){
this.lastBeep=s;
Sound.Play("倒數");
}
if(this.remain>0){return;}
if(this.ask.Auto){
this.Log("時間到，由電腦代為決定",Theme.Brass);
this.CloseAsk();
}
else {this.Reply(null,(-1));}
}
 Key(s,e){
if(this.ask==null||this.noteBox!=null){return;}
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
if(this.ask==null){this.prompt.Text=this.Waiting();}
else {this.FillAsk();}
this.buttons.LayoutTransform=Transform.Identity;
this.buttons.Measure(new Size(2000,100));
let bw=this.buttons.DesiredSize.Width,bk=Math.max(1,Math.min(Math.min(Settings.TextScale,1.2),bw>0?520/bw:1));
this.buttons.LayoutTransform=new ScaleTransform(bk,bk);
GamePage.FitSize(this.prompt,19,742-bw*bk-(this.clock.Text.length>0?50:20),52);
}
 FillAsk(){
if(this.choosing!=null){
let send=this.choosing.Kind===OptKind.Send;
this.prompt.Text=this.ask.Kind===AskKind.Target?this.ask.Text:send?"點選直達的對象":this.choosing.Kind===OptKind.Skill&&this.choosing.Func!==Func.Expose?"點選【"+$s(Names.Of$5(this.choosing.Skill))+"】"+$s((this.choosing.Func===Func.None?"":"（"+$s(Names.Of$4(this.choosing.Func))+"）"))+"的目標玩家":this.choosing.Func===Func.Expose?"點選要識破的那張牌":this.choosing.Func===Func.Burn?"點選要燒毀誰面前的黑色假情報":"點選【"+$s(Names.Of$4(this.choosing.Func))+"】的目標玩家";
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
this.prompt.Text=this.ask.Text;
if(!this.PickFromHand){this.panel=Theme.At($T.String_Contains(this.ask.Text,"燒毀")&&$L.All(this.ask.Options,((o)=>o.Owner>=0))?this.BurnPanel():this.PickPanel(),0,0,this.top);}
this.AddButton(this.ask.Max===0?"看完了":this.ask.Max>1?"確定（"+this.picks.length+"/"+this.ask.Max+"）":"確定",(()=>{
if(this.picks.length>=this.ask.Min){this.ReplyPicks();}
}),this.picks.length>=this.ask.Min?Theme.BrassDark:null);
return;
case AskKind.Choice:
this.prompt.Text=this.ask.Text;
for(let o of $it(this.ask.Options)){
let k=o;
this.AddButton(k.Text,(()=>this.Reply(k,(-1))),Theme.BrassDark);
}
return;
default:
this.prompt.Text=(this.ask.Text??"");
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
let g=$init(new Canvas(),$o1=>{$o1.Width=1140;$o1.Height=860;$o1.Background=Theme.B("#F00E141A");});
Theme.At(Theme.Center(Theme.Text(this.ask.Text,42,Theme.Paper,true),1140),0,18,g);
let roles=$L.ToList($L.Where(this.ask.Options,((o)=>o.Role!==Role.None)));
let dice=$L.FirstOrDefault(this.ask.Options,((o)=>o.Role===Role.None));
let w=roles.length>2?364:490,step=w+(roles.length>2?12:40),x0=(1140-roles.length*step+step-w)/2,pw=roles.length>2?186:210,ty=pw*1.5+26;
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
let name=$T.String_Replace($T.String_Substring(line,0,$T.String_IndexOf(line,"：")),"（限定）","");
let used=spent==null?Skill.None:($L.FirstOrDefault(spent,((k)=>Names.Of$5(k)===name))??0);
let red=used!==Skill.None;
let t=Theme.Text(red?$s(line)+"【"+$s(GamePage.SpentNote(used))+"】":line,size,red?Theme.B("#FF6B6F"):limit?GamePage.LimitText:$L.Any(Roles.TurnSkills,((k)=>Names.Of$5(k)===name))?GamePage.TurnText:Theme.Paper,red);
t.LineHeight=size*1.42;
s.Children.Add(t);
}
let m=Theme.Text("機密任務（只有打醬油的適用）："+$s(r.Mission),size,Theme.Dim);
m.LineHeight=size*1.42;
p.Children.Add(m);
return p;
}
 static SpentNote(k){
return Roles.IsLimit(k)?"本局已用過":$L.Contains(Roles.TurnSkills,k)?"本回合已發動":k===Skill.AiQing||k===Skill.JiuMei?"已發動，不能再用":k===Skill.ZaiHou?"翻開身份牌的效果已用過":k===Skill.ShengDong?"已發動，角色翻開後才能再用":"已發動，角色蓋伏後才能再用";
}
 static RoleTextFit(r,width,size,height){
for(let f=size*Settings.TextScale;;f-=0.5){
let p=GamePage.RoleText(r,width,f);
p.Measure(new Size(width,4000));
if(p.DesiredSize.Height<=height||f<=12){return p;}
}
}
 PickPanel(){
let g=$init(new Canvas(),$o1=>{$o1.Width=1140;$o1.Height=588;$o1.Background=Theme.B("#E60E141A");});
Theme.At(Theme.Center(Theme.Text(this.ask.Text,26,Theme.Paper,true),1140),0,58,g);
let n=this.ask.Options.length,cols=n<=8?n:n<=24?12:n<=39?13:17,rows=Math.trunc((n+cols-1)/Math.max(1,cols));
let w=Math.min(150,Math.min(1090/cols-8,(rows===1?300:458/rows-8)/1.5)),step=w+8,y0=rows===1?180:112;
for(let i=0;i<n;i++){
let r=Math.trunc(i/cols),inRow=Math.min(cols,n-r*cols);
let x=(1140-inRow*step+8)/2+(i%cols)*step,y=y0+r*(w*1.5+8);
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
let g=$init(new Canvas(),$o1=>{$o1.Width=1140;$o1.Height=588;$o1.Background=Theme.B("#F20E141A");});
let play=this.BurnChoosing;
let all=play?$L.ToList($L.SelectMany(this.choosing.Targets,((s)=>$L.Select($L.Where(this.v.Seats[s].Intel,((c)=>c.Has(CardColor.Black))),((c)=>({Seat:s,Card:c,Id:(-1)})))))):$L.ToList($L.Select(this.ask.Options,((o,i)=>({Seat:o.Owner,Card:this.ask.Cards[i],Id:o.Id}))));
let groups=$L.ToList($L.OrderBy($L.GroupBy(all,((x)=>x.Seat)),((x)=>(x.Key-this.v.Me+this.v.Seats.length)%this.v.Seats.length)));
Theme.At(Theme.Center(Theme.Text(play?"選擇要燒毀的情報":this.ask.Text,28,Theme.Paper,true),1140),0,20,g);
Theme.At(Theme.Center(Theme.Text(play?"點一張牌就會對那位玩家使用【燒毀】":this.ask.Max>1?"點選要燒毀的牌，已選 "+this.picks.length+"／"+this.ask.Max+" 張":"點選後按「確定」",16,Theme.Dim),1140),0,60,g);
let pad=12,gap=16,head=40,top0=92,room=486;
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
let best=Math.min(200,((486-16*(rows-1))/rows-40-12)/1.5);
at=0;
for(let n of $it(c)){
let k=$L.Sum($L.Take($L.Skip(groups,at),n),((x)=>$L.Count(x)));
best=Math.min(best,(1108-16*(n-1)-n*2*12-8*(k-n))/k);
at+=n;
}
if(best>w){
w=best;
cut=c;
}
}
let gh=40+w*1.5+12,y=92+(486-cut.length*gh-(cut.length-1)*16)/2;
let from=0;
for(let n of $it(cut)){
let row=$L.ToList($L.Take($L.Skip(groups,from),n));
from+=n;
let width=((k)=>Math.max(150,24+k*w+8*(k-1)));
let x=(1140-$L.Sum(row,((q)=>width($L.Count(q))))-16*(n-1))/2;
for(let q of $it(row)){
let seat=q.Key,k=$L.Count(q);
let gw=width(k);
let s=this.v.Seats[seat];
Theme.At($init(new Border(),$o1=>{$o1.Width=gw;$o1.Height=gh;$o1.Background=Theme.Panel;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1.5);$o1.CornerRadius=new CornerRadius(10);}),x,y,g);
let name=Theme.Text(this.NameOf(seat),19,Theme.Paper,true);
name.TextTrimming=TextTrimming.CharacterEllipsis;
name.TextWrapping=TextWrapping.NoWrap;
name.MaxWidth=gw-24-62;
Theme.At(name,x+12,y+8,g);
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
Theme.At(c1,cx,y+40,g);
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
if(this.v.Transit==null){return "要回應嗎？";}
return this.v.Transit.Back?(this.ask.AtMe?"你傳出的情報回到你面前，必須接收。要先使用技能嗎？":$s(this.NameOf(this.v.Transit.Sender))+"傳出的情報回到自己面前，要回應嗎？"):this.ask.AtMe?$s(this.NameOf(this.v.Transit.Sender))+"傳出的情報到了你面前，要使用功能牌嗎？":this.v.Transit.At===this.v.Transit.Sender?$s(this.NameOf(this.v.Transit.Sender))+"宣告傳遞"+$s(Names.Of$2(this.v.Transit.Trans))+"，要回應嗎？":"情報到了"+$s(this.NameOf(this.v.Transit.At))+"面前，要回應嗎？";
}
 Waiting(){
if(this.v==null||!this.v.Started){return "等待其他玩家…";}
if(this.v.Over){return "遊戲結束";}
if(!this.v.Seats[this.v.Me].Alive){return "你已出局，觀看中";}
return this.v.Transit!=null||this.v.Stack.length>0?"等待其他玩家…":this.v.Turn===this.v.Me?"":"等待"+$s(this.NameOf(this.v.Turn))+"行動…";
}
 NameOf(s){
return s<0||s>=this.v.Seats.length?"":s===this.v.Me?"你":this.v.Seats[s].Name;
}
 get Exposing(){
return this.choosing!=null&&this.choosing.Kind!==OptKind.Send&&this.choosing.Func===Func.Expose;
}
 MarkTargets(){
for(let kv of $it(this.seatEl)){GamePage.SetGlow(kv.Value,this.choosing!=null&&!(this.Exposing)&&$C.has(this.choosing.Targets,kv.Key));}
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
if(i<=side){return new Point(1134-hw,ys[i-1]);}
let mx=Math.max(148,hw+4);
if(i<=side+mid){return mid===1?new Point(565,y0):new Point(i===side+1?565+mx:565-mx,y0);}
return new Point(6+hw,ys[n-1-i]);
}
 TransitPos(s){
let p=this.SeatPos(s);
if(s===this.v.Me){return new Point(565,500);}
if(p.X>880||p.X<250){
let d=122*Math.max(1,this.seatK)+56;
return new Point(p.X>565?p.X-d:p.X+d,p.Y);
}
return p.X===565?new Point(565+122*Math.max(1,this.seatK)+50,84):new Point(p.X,150*Math.max(1,this.seatK)+76);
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
this.turnText.Text=!this.v.Started?"準備開始":this.v.Over?"遊戲結束":this.v.Turn===this.v.Me?"你的回合":$s(this.v.Seats[this.v.Turn].Name)+"的回合";
this.RefreshAsk();
}
 RenderPhase(){
let now=this.v.Transit!=null?1:this.v.Sent?2:0;
let big=this.v.Stack.length===0&&this.v.Transit==null;
let w=["出牌","傳情報","收尾"];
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
let t=Theme.Text(this.v.Turn===this.v.Me?"你的回合":$s(this.v.Seats[this.v.Turn].Name)+"的回合",34,this.v.Turn===this.v.Me?Theme.Brass:Theme.Paper,true);
t.HorizontalAlignment=HorizontalAlignment.Center;
t.TextWrapping=TextWrapping.NoWrap;
t.Margin=new Thickness(0,0,0,10);
box.Children.Add(t);
}
box.Children.Add(sp);
box.Measure(new Size(600,200));
Theme.At(box,565-box.DesiredSize.Width/2,big?255:565,this.midLayer);
}
 StackRow(n,gap,mid){
let left=14+244*this.seatK,right=1126-244*this.seatK;
if(this.v.Transit!=null&&this.v.Transit.At!==this.v.Me){
let t=this.TransitPos(this.v.Transit.At);
if(t.Y>120){
if(t.X<565){left=Math.max(left,t.X+54);}
else {right=Math.min(right,t.X-54);}
}
}
gap.v=n<2?136:Math.max(40,Math.min(136,(right-left-116)/(n-1)));
let half=(gap.v*(n-1)+116)/2;
mid.v=Math.max(left+half,Math.min(right-half,565));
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
let por=s.Role!==Role.None&&s.RoleUp?CardArt.RoleCard(s.Role,47):CardArt.Back(47);
Theme.At(por,8,7,c);
if(s.Role!==Role.None&&!s.RoleUp){
let g0=CardArt.RoleCard(s.Role,47);
g0.Opacity=0.4;
Theme.At(g0,8,7,c);
por=g0;
}
if(s.Role!==Role.None){this.HoverRole(por,s.Role,s.Spent);}
if(s.Spent!=null&&s.Spent.length>0){Theme.At(GamePage.SpentTag($L.All(s.Spent,((k)=>Roles.IsLimit(k)))?"限定已用":"已發動",47,11),8,61,c);}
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
if(s.Secret){Theme.At($init(new Border(),$o1=>{$o1.Child=Theme.Text("密",12,Theme.InkText,true);$o1.Background=Theme.Brass;$o1.CornerRadius=new CornerRadius(3);$o1.Padding=new Thickness(3,0,3,1);}),w-24,74,c);}
}
if(mark){
Theme.At(this.MarkBox(i),w-42,72,c);
let mk;
if($C.tryGet(this.marks,i,{get v(){return mk;},set v($){mk=$;}},0)){Theme.At($init(new Border(),$o1=>{$o1.Width=7;$o1.Height=h-24;$o1.CornerRadius=new CornerRadius(3);$o1.Background=Theme.Of$2(mk);}),0,12,c);}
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
if(this.choosing!=null&&!this.Exposing&&$C.has(this.choosing.Targets,i)){this.Reply(this.choosing,i);}
}));
let sk=me?1:this.seatK;
if(!me){g.LayoutTransform=new ScaleTransform(sk,sk);}
Theme.At(g,p.X-w*sk/2,p.Y-h*sk/2,this.seatLayer);
$ds(this.seatEl,i,g);
}
 RenderMyIdentity(c,s){
let x=10;
if(this.v.Started){Theme.At(CardArt.Identity(this.v.Identity,92),x,122,c);}
else {Theme.At(CardArt.Back(92),x,122,c);}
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
if(s.Spent!=null&&s.Spent.length>0){Theme.At(GamePage.SpentTag($s($T.String_Join("\n",$L.Select(s.Spent,((k)=>$s(Names.Of$5(k))+$s((Roles.IsLimit(k)?"・本局":$L.Contains(Roles.TurnSkills,k)?"・本回合":""))))))+"\n已發動",92,13),x,126,c);}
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
let s=w<100?"試探 "+(l.length+used.length):r==null?"發動試探 "+used.length+" 次":$s((l.length>1?l.length+" 次・":sure?"":"試探："))+$s((sure?this.ProbeEnd(r):GamePage.ProbeWord(r)));
let t=Theme.Text(s,12.5,sure?Theme.InkText:Theme.Paper,true);
t.TextWrapping=TextWrapping.NoWrap;
t.HorizontalAlignment=HorizontalAlignment.Center;
t.VerticalAlignment=VerticalAlignment.Center;
let b=$init(new Border(),$o1=>{$o1.Tag="note";$o1.Child=t;$o1.Width=w;$o1.Height=20;$o1.Background=sure?Theme.Brass:Theme.B("#4A5F8C");$o1.CornerRadius=new CornerRadius(4);});
this.HoverShow(b,(()=>{
let sp=$init(new StackPanel(),$o1=>{$o1.Width=400;$o1.Margin=new Thickness(16,10,16,14);});
let who=seat===this.v.Me?"你":this.v.Seats[seat].Name;
if(l.length>0){sp.Children.Add(Theme.Text($s(who)+"被試探的紀錄",18,Theme.Brass,true));}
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
 ProbeEnd(k){
if(k.Unsure){return "無法確定";}
let f=GamePage.Truth(k,this.v);
if(f!==Faction.None){return "是"+$s(Names.Of$3(f));}
return $s((k.Old?"之前":""))+$s((k.Result===ProbeResult.Claim?"不是":"是"))+$s(Names.Of$3(k.Guess));
}
 ProbeRow(target,k,width){
let d=$init(new DockPanel(),$o1=>{$o1.Margin=new Thickness(14,8,14,9);});
let f=GamePage.Truth(k,this.v);
let by=Theme.Text($s(this.NameOf(k.By))+"試探"+$s((k.By!==this.v.Me&&target!==this.v.Me?"・真相":"")),14,Theme.Dim);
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
let end=Theme.Text(this.ProbeEnd(k),18,f===Faction.Lurker?Theme.B("#FF8A8E"):f===Faction.Bureau?Theme.B("#7DB8FF"):f===Faction.Bystander?Theme.Brass:k.Unsure||k.Old?Theme.Dim:Theme.Paper,f!==Faction.None);
end.VerticalAlignment=VerticalAlignment.Center;
d.Children.Add(end);
return $init(new Border(),$o1=>{$o1.Child=d;$o1.Width=width;$o1.Margin=new Thickness(0,8,0,0);$o1.Background=Theme.Panel;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1);$o1.CornerRadius=new CornerRadius(8);});
}
 static ProbeWord(r){
return r.Result===ProbeResult.Draw?"抽 2":r.Result===ProbeResult.Discard?"棄 1":"宣稱";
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
let w=128,step=n>1?Math.min(w+10,(774-w)/(n-1)):0,x0=356+(774-(n-1)*step-w)/2;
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
let hy=sel?642:654;
$ev(g,"MouseEnter",((s,e)=>Canvas.SetTop(g,hy-16)));
$ev(g,"MouseLeave",((s,e)=>Canvas.SetTop(g,hy)));
this.Hover(g,c);
Theme.At(g,x0+i*step,hy,this.handLayer);
$ds(this.handEl,c.Id,g);
}
}
 HandCenter(){
return new Point(743,750);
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
let t=Theme.Text(s,size,Theme.Paper,true);
t.TextAlignment=TextAlignment.Center;
t.HorizontalAlignment=HorizontalAlignment.Center;
return $init(new Border(),$o1=>{$o1.Child=t;$o1.Width=w;$o1.Background=Theme.B("#E0C62F37");$o1.CornerRadius=new CornerRadius(4);$o1.Padding=new Thickness(1,1,1,2);$o1.IsHitTestVisible=false;});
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
let k=Math.min(Settings.TextScale,Math.min(1110/x.DesiredSize.Width,(p.Y>600?574:840)/x.DesiredSize.Height));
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
 Log(s,b=null,head=false){
let t=Theme.Text(s,head?15:14.5,(b??Theme.Dim),head);
t.Margin=new Thickness(0,head?10:2,0,1);
this.log.Children.Add(t);
if(this.log.Children.Count>300){this.log.Children.RemoveAt(0);}
this.logView.ScrollToEnd();
}
 static VX=570;
 static Tint(r){
return r===Role.None?Theme.Brass:Theme.B(GamePage.RoleTints[r%GamePage.RoleTints.length]);
}
 over=null;
 overPanel(e){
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
let title=draw?"平手，沒有贏家":steal?$s(this.NameOf(e.Target))+"奪走了勝利":!solo?$s(Names.Of$3(e.Factions[e.Seat]))+"獲勝":mission.length>0&&last.length>0?$s($T.String_Join("、",$L.Select($L.Concat(last,mission),$m(this,"NameOf"))))+"獲勝":last.length>0?$s(this.NameOf(last[0]))+$s((e.Flag?"殲滅所有對手，獲勝":"是最後倖存者，獲勝")):$s($T.String_Join("、",$L.Select(mission,$m(this,"NameOf"))))+"完成機密任務獲勝";
this.Log(draw?"所有人都出局，平手":$s((steal?$s(this.NameOf(e.Seat))+"達成勝利條件，但":""))+$s(title),Theme.Brass,true);
for(let i of $it(GamePage.Seats(ways,[WinWay.Shared,WinWay.Escort]))){this.Log($s(this.NameOf(i))+"一同獲勝",Theme.Good,true);}
if(!draw){
let click=$init(new Border(),$o1=>{$o1.Width=1140;$o1.Height=860;$o1.Background=Brushes.Transparent;$o1.Cursor=Cursors.Hand;});
$ev(click,"MouseLeftButtonUp",((s,a)=>Anim.Hurry=true));
this.top.Children.Add(click);
this.fx.Clip=new RectangleGeometry(new Rect(0,0,1140,860));
try{
(await this.FxVictory(e,nv,ways));
}catch($e){{let ex=$e;App.Log(ex);}}finally{
Anim.Hurry=false;
this.top.Children.Remove(click);
this.fx.RenderTransform=Transform.Identity;
this.fx.Clip=null;
}
let end=this.Put($init(new Rectangle(),$o1=>{$o1.Width=1140;$o1.Height=860;$o1.Fill=Theme.B("#080C11");}),new Point(570,430));
(await Anim.Run(240,((x)=>end.Fade(x))));
}
Sound.Play(win?"勝利":"遊戲結束");
let g=this.ResultPanel(e,nv,ways,title,draw,win,steal);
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
let q=this.Put($init(new Rectangle(),$o1=>{$o1.Width=1140;$o1.Height=860;$o1.Fill=Theme.B(color);}),new Point(570,430));
q.Fade(0);
let h=this.Put(Theme.Text("點一下畫面可以跳過",15,Theme.Dim),new Point(570,836));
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
return this.Put(t,new Point(570,y));
}
 static Face(seat,nv,w){
let s=nv.Seats[seat];
return s.Role!==Role.None?CardArt.RoleCard(s.Role,w):CardArt.Identity(Math.max(0,s.Identity),w);
}
 static RoleName(seat,nv){
return nv.Seats[seat].Role===Role.None?"":"（"+$s(Names.Of$6(nv.Seats[seat].Role))+"）";
}
 Glow(c,size){
let k=(c).Color;
let b=new RadialGradientBrush(Color.FromArgb(170,k.R,k.G,k.B),Color.FromArgb(0,k.R,k.G,k.B));
return $init(new Ellipse(),$o1=>{$o1.Width=size;$o1.Height=size;$o1.Fill=b;});
}
 async FxSteal(e,nv){
let c=new Point(570,390);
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
t.At(new Point(570,110+60*x));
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
this.Put($init(new Rectangle(),$o1=>{$o1.Width=1260;$o1.Height=980;$o1.Fill=Theme.B("#070B0D");}),new Point(570,430));
let glow=this.Put(this.Glow(Theme.B("#2FA35A"),860),new Point(570,410));
glow.Fade(0);
let cracks=$L.ToList($L.Select([356,784],((x)=>this.Put(GamePage.Cracks(rnd),new Point(x,470),0))));
let viper=this.Put(GamePage.Face(e.Target,nv,260),new Point(570,410));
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
let red=this.Put($init(new Rectangle(),$o1=>{$o1.Width=1260;$o1.Height=980;$o1.Fill=Theme.B("#7A0F1B");}),new Point(570,430));
red.Fade(0);
let word=this.Title("勝利已被奪走",140,green,68);
word.Fade(0);
let sub=this.Title($s(this.NameOf(e.Target))+"（蝮蛇）獨自獲勝——沒有任何人死亡",766,Theme.Paper,27);
sub.Fade(0);
let shake=new TranslateTransform();
this.fx.RenderTransform=shake;
let stay=new TranslateTransform();
this.fx.Clip=$init(new RectangleGeometry(new Rect(0,0,1140,860)),$o1=>{$o1.Transform=stay;});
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
s.At(new Point(570+sw*34,Anim.Lerp(390-24*back,250,h)));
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
l.L.X1=570+Math.cos(l.A)*b;
l.L.Y1=430+Math.sin(l.A)*b;
l.L.X2=570+Math.cos(l.A)*far;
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
for(let x of $it(upper?[330,810]:[440,700])){g.Children.Add($init(new Path(),$o1=>{$o1.Data=Geometry.Parse(upper?"M-44,-30C-62,120 -44,280 26,430C24,290 34,130 46,-30Z":"M-20,10C-24,-70 -14,-150 12,-215C16,-140 22,-60 22,10Z");$o1.Fill=ivory;$o1.OpacityMask=upper?new LinearGradientBrush(Colors.Transparent,Colors.Black,new Point(0,0.065),new Point(0,0.7)):new LinearGradientBrush(Colors.Black,Colors.Transparent,new Point(0,0.33),new Point(0,0.97));$o1.RenderTransform=$init(new TransformGroup(),$o2=>{{let $p3=$o2.Children;$p3.Add(new ScaleTransform(x<570?1:(-1),1));$p3.Add(new TranslateTransform(x,upper?20:(-10)));}});}));}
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
(await this.OpenFile(seat,nv,new Point(570,420),1));
(await Anim.Run(260,((x)=>t.Fade(x))));
(await Anim.Wait(2000));
}
 async FxMissions(seats,nv){
(await this.Shade());
let n=seats.length;
let w=Math.min(376,1130/n),k=Math.min(0.5,(w-16)/720);
this.Title("機密任務同時完成",90,Theme.Brass);
for(let i=0;i<n;i++){
(await this.OpenFile(seats[i],nv,new Point(570+(i-(n-1)/2)*w,265),k));
(await Anim.Wait(160));
}
GamePage.Play1("勝利_同時任務");
let g=this.Put(this.Glow(Theme.Brass,900),new Point(570,600));
let cards=$L.ToList($L.Select(seats,((s,i)=>this.Put(GamePage.Face(s,nv,190),new Point(570+(i-(n-1)/2)*210,1050)))));
let t=this.Title($s($T.String_Join("、",$L.Select(seats,$m(this,"NameOf"))))+"　一起獲勝！",792,Theme.Paper,30);
t.Fade(0);
(await Anim.Run(620,((x)=>{
for(let i=0;i<n;i++){cards[i].At(new Point(570+(i-(n-1)/2)*210,1050-440*x));}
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
let px=((s)=>570+(order.indexOf(s)-(n-1)/2)*step);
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
this.Put(Theme.Text("點一下畫面可以跳過",15,Theme.Dim),new Point(570,836));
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
let dark=this.Put($init(new Rectangle(),$o1=>{$o1.Width=1140;$o1.Height=860;$o1.Fill=spot;}),new Point(570,430));
dark.Fade(0);
GamePage.Play1("勝利_最後倖存");
(await Anim.Run(700,((x)=>{
dark.Fade(x);
spot.RadiusX=1200-960*x;
spot.RadiusY=1000-800*x;
})));
(await Anim.Wait(650));
let c=new Point(570,390);
let veil=this.Put($init(new Rectangle(),$o1=>{$o1.Width=1140;$o1.Height=860;$o1.Fill=Theme.B("#EE080C11");}),new Point(570,430));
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
 async Slashes(alive,nv){
this.fx.Children.Clear();
let red=Theme.B("#FF4A50");
let rnd=new Random();
let n=nv.Seats.length;
let dim=this.Put($init(new Rectangle(),$o1=>{$o1.Width=1140;$o1.Height=860;$o1.Fill=Theme.B("#A0120408");}),new Point(570,430));
this.Put(Theme.Text("點一下畫面可以跳過",15,Theme.Dim),new Point(570,836));
(await Anim.Run(260,((x)=>dim.Fade(x))));
for(let i of $it($L.Where($L.Select($L.Range(1,n),((k)=>(alive[0]+k)%n)),((k)=>!$C.has(alive,k))))){
let p=this.SeatPos(i);
let w=i===nv.Me?168:122*this.seatK,h=i===nv.Me?132:75*this.seatK;
let flip=rnd.Next(2)===0;
let a=new Point(p.X-w-34,p.Y+(flip?h:-(h))),b=new Point(p.X+w+34,p.Y-(flip?h:-(h)));
let slash=$init(new Line(),$o1=>{$o1.X1=a.X;$o1.Y1=a.Y;$o1.X2=a.X;$o1.Y2=a.Y;$o1.Stroke=Brushes.White;$o1.StrokeThickness=9;$o1.StrokeStartLineCap=PenLineCap.Triangle;$o1.StrokeEndLineCap=PenLineCap.Triangle;});
this.fx.Children.Add(slash);
GamePage.Play1("勝利_斬擊");
(await Anim.Run(110,((x)=>{
slash.X2=Anim.Lerp(a.X,b.X,x);
slash.Y2=Anim.Lerp(a.Y,b.Y,x);
}),false));
slash.Stroke=red;
let dead=this.Put($init(new Border(),$o1=>{$o1.Width=w*2+8;$o1.Height=h*2+8;$o1.Background=Theme.B("#D0300509");$o1.BorderBrush=red;$o1.BorderThickness=new Thickness(2);$o1.CornerRadius=new CornerRadius(12);}),p);
this.fx.Children.Remove(slash);
this.fx.Children.Add(slash);
let el;
let tt=$C.tryGet(this.seatEl,i,{get v(){return el;},set v($){el=$;}},null)?$as(el.RenderTransform,TranslateTransform):null;
(await Anim.Run(170,((x)=>{
dead.Fade(x);
let j=Math.sin(x*30)*9*(1-x);
dead.At(new Point(p.X+j,p.Y));
if(tt!=null){tt.X=j;}
slash.StrokeThickness=9-5*x;
}),false));
}
return (await this.Curtain());
}
 async Curtain(){
(await Anim.Wait(420));
let veil=this.Put($init(new Rectangle(),$o1=>{$o1.Width=1140;$o1.Height=860;$o1.Fill=Theme.B("#F20A0305");}),new Point(570,430));
veil.Fade(0);
let glow=this.Put(this.Glow(Theme.B("#C81E2A"),900),new Point(570,395));
(await Anim.Run(240,((x)=>{
veil.Fade(x);
glow.Fade(x);
})));
for(let l of $it($L.ToList($L.Where($L.OfType(this.fx.Children,FrameworkElement),((x)=>(x instanceof Line)||$as(x.Tag,$T.String)==="shot"))))){this.fx.Children.Remove(l);}
return glow;
}
 async FxSlay(seat,e,nv){
let red=Theme.B("#FF4A50");
let me=this.SeatPos(seat),c=new Point(570,395);
let glow=(await this.Slashes([seat],nv));
let f=this.Put(GamePage.Face(seat,nv,260),me,0.2);
GamePage.Play1("勝利_全員殲滅");
(await Anim.Run(480,((x)=>{
f.At(GamePage.Lerp(me,c,x));
f.Scale(0.2+0.8*x);
})));
let t=this.Title("全員殲滅",100,red,76);
t.Fade(0);
(await Anim.Run(200,((x)=>{
t.Fade(x);
t.Scale(2.6-1.6*x);
})));
(await Anim.Run(260,((x)=>f.At(new Point(c.X+Math.sin(x*28)*10*(1-x),c.Y))),false));
let s=this.Title($s(this.NameOf(seat))+$s(GamePage.RoleName(seat,nv))+$s((e.Factions[seat]===Faction.Bystander?"":"　"+$s(Names.Of$3(e.Factions[seat]))+"獲勝")),645,Theme.Paper,32);
let k2=this.Title("親手擊殺 "+e.Count+" 人，場上再無對手",696,red,25);
s.Fade(0);
k2.Fade(0);
(await Anim.Run(280,((x)=>{
s.Fade(x);
k2.Fade(x);
})));
(await Anim.Run(1900,((x)=>glow.Scale(1+0.05*Math.sin(x*12))),false));
}
 async Shots(alive,nv){
this.fx.Children.Clear();
let rnd=new Random();
let n=nv.Seats.length;
let dim=this.Put($init(new Rectangle(),$o1=>{$o1.Width=1140;$o1.Height=860;$o1.Fill=Theme.B("#A0060A0E");}),new Point(570,430));
this.Put(Theme.Text("點一下畫面可以跳過",15,Theme.Dim),new Point(570,836));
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
this.Smoke(p,rnd);
(await Anim.Wait(70+rnd.Next(90)));
}
return (await this.Curtain());
}
 async Smoke(p,rnd){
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
let c=130;
let at=((a,r)=>new Point(130+Math.cos(a)*r,130+Math.sin(a)*r));
let fade=((alpha,r)=>$init(new RadialGradientBrush(),$o1=>{$o1.MappingMode=BrushMappingMode.Absolute;$o1.Center=new Point(130,130);$o1.GradientOrigin=new Point(130,130);$o1.RadiusX=r;$o1.RadiusY=r;{let $p2=$o1.GradientStops;$p2.Add(new GradientStop(Color.FromArgb(alpha,238,245,248),0.1));$p2.Add(new GradientStop(Color.FromArgb(Math.trunc((alpha*0.55)),225,235,240),0.5));$p2.Add(new GradientStop(Color.FromArgb(0,215,228,234),1));}}));
g.Children.Add($init(new Ellipse(),$o1=>{$o1.Width=74;$o1.Height=74;$o1.Fill=new RadialGradientBrush(Color.FromArgb(120,226,234,238),Color.FromArgb(0,226,234,238));}));
Canvas.SetLeft(g.Children[0],93);
Canvas.SetTop(g.Children[0],93);
let n=30+rnd.Next(7);
for(let i=0;i<n;i++){
let major=rnd.Next(4)===0;
let a=(i+rnd.NextDouble()*0.9)*3.1415926535897931*2/n,len=major?72+rnd.NextDouble()*50:22+rnd.NextDouble()*32,half=(major?1.25:0.8)/9,bend=(rnd.NextDouble()-0.5)*0.05;
g.Children.Add($init(new Polygon(),$o1=>{$o1.Points=$init(new PointCollection(),$o2=>{$o2.Add(at(a-half,9));$o2.Add(at(a+bend,len));$o2.Add(at(a+half,9));});$o1.Fill=fade(major?235:190,len*1.05);}));
if(!major||rnd.Next(2)===0){continue;}
let r0=len*(0.35+rnd.NextDouble()*0.2),a1=a+(rnd.Next(2)===0?0.2:(-0.2));
g.Children.Add($init(new Line(),$o1=>{$o1.X1=at(a,r0).X;$o1.Y1=at(a,r0).Y;$o1.X2=at(a1,len*0.86).X;$o1.Y2=at(a1,len*0.86).Y;$o1.Stroke=fade(150,len);$o1.StrokeThickness=0.8;}));
}
for(let i=0;i<34;i++){
let a=rnd.NextDouble()*3.1415926535897931*2,r=9+Math.pow(rnd.NextDouble(),1.6)*15,s=2+rnd.NextDouble()*3.6;
let q=at(a,r);
let v=(150+rnd.Next(100));
g.Children.Add($init(new Polygon(),$o1=>{$o1.Points=$init(new PointCollection(),$o2=>{$o2.Add(new Point(q.X+Math.cos(a)*s,q.Y+Math.sin(a)*s));$o2.Add(new Point(q.X+Math.cos(a+2)*s*0.7,q.Y+Math.sin(a+2)*s*0.7));$o2.Add(new Point(q.X+Math.cos(a+4)*s*0.8,q.Y+Math.sin(a+4)*s*0.8));});$o1.Fill=new SolidColorBrush(Color.FromArgb(Math.trunc((200-(r-9)*8)),v,Math.min(255,v+6),Math.min(255,v+9)));}));
}
let pts=new PointCollection();
for(let i=0;i<18;i++){pts.Add(at(i*3.1415926535897931*2/18,8.6+rnd.NextDouble()*2.4));}
g.Children.Add($init(new Polygon(),$o1=>{$o1.Points=pts;$o1.Fill=Brushes.Black;$o1.Stroke=Theme.B("#B0F4F8FA");$o1.StrokeThickness=0.9;}));
return g;
}
 async FxWipe(seats,e,nv){
let side=e.Factions[seats[0]];
let c=side===Faction.Lurker?Theme.Glow(CardColor.Red):Theme.Glow(CardColor.Blue);
let n=seats.length;
let w=Math.min(230,1040/n-20),step=w+20;
let red=(await this.Shots(seats,nv));
GamePage.Play1("勝利_殲滅敵方");
let glow=this.Put(this.Glow(c,1000),new Point(570,400));
glow.Fade(0);
let cards=$L.ToList($L.Select(seats,((s)=>this.Put(GamePage.Face(s,nv,w),this.SeatPos(s),0.2))));
(await Anim.Run(560,((x)=>{
red.Fade(1-x);
glow.Fade(x);
for(let i=0;i<n;i++){
cards[i].At(GamePage.Lerp(this.SeatPos(seats[i]),new Point(570+(i-(n-1)/2)*step,400),x));
cards[i].Scale(0.2+0.8*x);
}
})));
for(let i=0;i<n;i++){
let a=Theme.Text(this.NameOf(seats[i]),20,Theme.Paper,true);
a.TextWrapping=TextWrapping.NoWrap;
this.Put(a,new Point(570+(i-(n-1)/2)*step,400+w*0.75+24));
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
 ResultPanel(e,nv,ways,title,draw,win,steal){
let g=$init(new Canvas(),$o1=>{$o1.Width=1140;$o1.Height=860;$o1.Background=Theme.B("#F00E141A");});
let n=nv.Seats.length;
let t=Theme.Text(title,title.length>16?38:50,draw?Theme.Paper:Theme.Brass,true);
Theme.At(Theme.Center(t,1140),0,title.length>16?26:18,g);
if(!draw){Theme.At(Theme.Center(Theme.Text(win?"你獲勝了":"你輸了",24,win?Theme.Good:Theme.Dim,true),1140),0,88,g);}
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
let w=Math.min(250,1100/up.length),cw=Math.min(158,w-46),x0=(1140-up.length*w)/2,y=138+(158-cw)*0.75;
let light=this.Glow(Theme.Brass,620);
light.Width=Math.min(1140,up.length*w+360);
light.Height=430;
light.Opacity=0.75;
Theme.At(light,(1140-light.Width)/2,50,g);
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
Theme.At(Theme.Center(Theme.Text($s((role?$s(Roles.Get(nv.Seats[i].Role).Name)+"・":""))+$s(Names.Of$3(e.Factions[i])),18,e.Factions[i]===Faction.Lurker?Theme.B("#FF8A8E"):e.Factions[i]===Faction.Bureau?Theme.B("#86BBFF"):Theme.Brass,true),w),x0+a*w,428,g);
spot(i,x0+a*w,y-20,w,474-y,false);
}
}
if(low.length>0){
let y=draw?250:520,w=Math.min(draw?170:158,1124/low.length),cw=Math.min(68,(w-12)/2),x0=(1140-low.length*w)/2;
if(!draw){
Theme.At($init(new Rectangle(),$o1=>{$o1.Width=1060;$o1.Height=1;$o1.Fill=Theme.Line;}),40,489,g);
let h=$init(new Border(),$o1=>{$o1.Child=Theme.Text("其他玩家",17,Theme.Dim,true);$o1.Background=Theme.B("#0E141A");$o1.Padding=new Thickness(14,0,14,0);});
h.Measure(new Size(300,60));
Theme.At(h,570-h.DesiredSize.Width/2,476,g);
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
spot(i,x0+a*w,y,w,176,true);
}
}
if(spots.length>0){Theme.At(Theme.Center(Theme.Text("滑鼠移到打醬油的玩家上，可以看他的獲勝條件",15,Theme.Dim),1140),0,824,g);}
if(Session.IsHost){Theme.At(Theme.Button("回到等候室，再來一局",(()=>Session.Send($init(new Msg(),$o1=>{$o1.Kind="again";}))),Theme.Red,22,340,60),400,752,g);}
else {Theme.At(Theme.Center(Theme.Text("等待房主開始下一局",20,Theme.Dim),1140),0,770,g);}
return g;
}
 constructor(){super();this.Background=Theme.Felt;
this.Focusable=true;
Theme.At($init(new Ellipse(),$o1=>{$o1.Width=760;$o1.Height=400;$o1.Stroke=Theme.Line;$o1.StrokeThickness=2;$o1.Fill=Theme.B("#1B2E34");}),185,85,this);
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
this.promptBar=$init(new Border(),$o1=>{$o1.Child=pg;$o1.Width=774;$o1.Height=56;$o1.Background=Theme.Panel;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1.5);$o1.CornerRadius=new CornerRadius(8);});
Theme.At(this.promptBar,356,590,this.uiLayer);
this.uiLayer.Children.Add($init(new Rectangle(),$o1=>{$o1.Width=300;$o1.Height=860;$o1.Fill=Theme.Ink;}));
Canvas.SetLeft(this.uiLayer.Children[this.uiLayer.Children.Count-1],1140);
this.turnText.Width=270;
this.turnText.Height=32;
this.turnText.TextWrapping=TextWrapping.NoWrap;
Theme.At(this.turnText,1158,18,this.uiLayer);
this.logView=$init(new ScrollViewer(),$o1=>{$o1.Content=this.log;$o1.Width=270;$o1.Height=606;$o1.VerticalScrollBarVisibility=ScrollBarVisibility.Hidden;});
Theme.At(this.logView,1158,60,this.uiLayer);
Theme.At(this.PassToggle(),1155,680,this.uiLayer);
let six=[Theme.Button("互動",$m(this,"OpenEmotes"),Theme.B("#2F7D5B"),16,85,44),Theme.Button("試探紀錄",$m(this,"OpenProbes"),Theme.B("#4A5F8C"),16,85,44),Theme.Button("設定",$m(this,"OpenSettings"),null,16,85,44),Theme.Button("角色圖鑑",$m(this,"OpenCodex"),Theme.BrassDark,16,85,44),Theme.Button("遊戲說明",$m(this,"OpenHelp"),Theme.BrassDark,16,85,44),Theme.Button("離開遊戲",$m(this,"Leave"),null,16,85,44)];
for(let i=0;i<6;i++){
six[i].Padding=new Thickness(2,0,2,0);
Theme.At(six[i],1155+i%3*92.5,730+Math.trunc(i/3)*52,this.uiLayer);
}
let pt=$init(new StackPanel(),$o1=>{$o1.VerticalAlignment=VerticalAlignment.Center;});
this.pauseText.TextAlignment=TextAlignment.Center;
this.pauseText.HorizontalAlignment=HorizontalAlignment.Center;
pt.Children.Add(this.pauseText);
this.takeOver=Theme.Button("由電腦暫時接手",(()=>Session.Send($init(new Msg(),$o1=>{$o1.Kind="takeover";}))),Theme.Red,22,300,60);
this.takeOver.Margin=new Thickness(0,26,0,0);
pt.Children.Add(this.takeOver);
this.pauseBar=$init(new Border(),$o1=>{$o1.Child=pt;$o1.Width=1140;$o1.Height=860;$o1.Background=Theme.B("#C80E141A");$o1.Visibility=Visibility.Collapsed;});
this.top.Children.Add(this.pauseBar);
$ev(this.timer,"Tick",((s,e)=>this.TickClock()));
this.lastTick=$T.DateTime.UtcNow;
this.timer.Start();
$ev(App.Win,"PreviewKeyDown",$m(this,"Key"));
$ev(Settings,"TextChanged",$m(this,"ApplyText"));
this.ApplyText();}
}
$lazy(GamePage,{
 Tints:()=>["#C98B4B","#5E9C8F","#8C7BB5","#B56E78","#7C9B4E","#5C8DB8","#B0A14A","#A0705A","#6F7F8C"],
 QuickNotes:()=>["潛伏戰線？","軍情局？","打醬油的？","可疑","隊友"],
 LimitText:()=>Theme.B("#D9BC66"),
 LimitButton:()=>Theme.B("#7D6220"),
 TurnText:()=>Theme.B("#7FB2F5"),
 DeckPos:()=>new Point(445,455),
 DiscardPos:()=>new Point(685,455),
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
this.t.X=!this.inside||a>570?this.want.X:Math.max(a,Math.min(1140-a,this.want.X));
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
return $init(new Border(),$o1=>{$o1.Child=Theme.Text(s,size,Theme.Paper,true);$o1.Background=bg;$o1.CornerRadius=new CornerRadius(5);$o1.Padding=new Thickness(9,2,9,3);});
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
let y=this.Points(22,308,620,20,["殲滅敵方：活著的人全部屬於同一個陣營（至少 2 人），該陣營立即獲勝。還有打醬油的活著就不算。","最後倖存：其他人都出局，只剩自己活著，立即獲勝。"]);
Theme.At(Theme.Text("同時達成的時候",20,Theme.Brass,true),22,y+10,this.body);
this.Points(22,y+46,620,20,["達成條件就立刻結束，不需要宣告。","同時達成時，輪到回合的玩家優先，再依座位順序。","幾位打醬油的同時完成任務，會一起獲勝。"]);
Theme.At(HelpPage.Box(688,400,Theme.Bad),688,244,this.body);
Theme.At(Theme.Text("死亡與輸掉",24,Theme.Bad,true),710,260,this.body);
this.Points(710,308,640,20,["面前有第 3 張黑色情報就死亡出局，並公開身份。","第 3 張黑色到手當下就死，來不及用【燒毀】，要提早燒。","如果同一張牌剛好也讓他達成勝利條件，算獲勝，不算死亡。","輪到自己卻沒有牌可以當情報傳出，會直接輸掉，這種情況不公開身份。","有些角色的技能會在有人死亡時發動，也有角色的任務和死亡有關。"]);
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
this.Points(22,426,620,20,["大家同時決定要不要出牌，一次只會打出一張。","同時有人要出牌時，從上一位出牌者的右手邊開始算，先輪到的人先出。","連線時，每次回應有 10 秒可以考慮。"]);
Theme.At(HelpPage.Box(688,270),688,362,this.body);
this.Head("功能卡和角色技能",710,378);
this.Points(710,426,640,20,["角色技能的優先權比功能卡高，不能用【識破】擋下。","例外：鋼鐵特工K的「警覺」可以擋下把牌「當作」其他卡使用的技能，例如預謀、換日、聲東擊西。","截上截發動後，別人再打出的【截獲】搶不走。"]);
}
 People(){
Theme.At(HelpPage.Box(666,352),0,0,this.body);
this.Head("身份",22,16);
this.Points(22,64,620,20,["身份決定你怎麼贏：潛伏戰線、軍情局，或打醬油的。","身份全程保密，直到死亡或發動某些技能才會公開。","可以從別人收了什麼、拒絕什麼、把牌傳給誰來推測。","有人集滿 3 張紅色卻沒有獲勝，他就一定不是潛伏戰線；藍色同理。","可以點「標記身份」或寫註記，只有自己看得到。"]);
Theme.At(HelpPage.Box(688,352),688,0,this.body);
this.Head("角色",710,16);
Theme.At(CardArt.RoleCard(Role.Viper,118),710,62,this.body);
Theme.At(CardArt.RoleCard(Role.LaoGui,118),842,62,this.body);
Theme.At(Theme.Center(Theme.Text("公開角色",15,Theme.Brass,true),118),710,244,this.body);
Theme.At(Theme.Center(Theme.Text("潛伏角色",15,Theme.Brass,true),118),842,244,this.body);
this.Points(982,64,372,17.5,["角色和身份無關，任何身份都可能拿到任何角色。","公開角色：一開始就讓大家看到。","潛伏角色：一開始蓋著，發動「翻開此角色」的技能時才亮出來。蓋著時其他技能不能用。","男性、女性會影響部分技能。"]);
Theme.At(HelpPage.Box(1376,336),0,374,this.body);
this.Head("技能文字的顏色",22,390);
let col=[({C:Theme.Paper,N:"白色",T:"條件符合就能發動，沒有次數限制。"}),({C:Theme.B("#7FB2F5"),N:"藍色",T:"每回合（或每次傳遞）只能發動一次。"}),({C:Theme.B("#D9BC66"),N:"黃色",T:"限定技能，整局只能用一次。"}),({C:Theme.Bad,N:"紅色註記",T:"已經發動過，目前不能再用。"})];
for(let i=0;i<4;i++){
let x=22+i*336;
Theme.At($init(new Border(),$o1=>{$o1.Width=320;$o1.Height=116;$o1.Background=Theme.Ink;$o1.CornerRadius=new CornerRadius(8);}),x,438,this.body);
Theme.At(Theme.Text(col[i].N,21,col[i].C,true),x+16,450,this.body);
Theme.At(HelpPage.Words(col[i].T,16.5,290,Theme.Dim),x+16,486,this.body);
}
this.Points(22,578,1320,20,["滑鼠移到角色牌上可以看技能；25 位角色的技能、任務和你的戰績都在「角色圖鑑」。","打醬油的才有機密任務。有陣營的人拿到同一張角色牌，只看技能、不看任務。"]);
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
let n=[["簡易","沒有打醬油的，可以選擇要不要使用角色牌與技能。適合第一次玩。"],["混色牌模式","加入紅黑、藍黑的牌，同時算兩種顏色：既能幫忙湊滿 3 張，也算 1 張黑色情報。"],["專長補給","技能需要特定功能卡的角色，保證抽得到那種牌。開局 3 張一定有 1 張，之後每兩次回合抽牌至少進 1 張。"],["出牌時間（連線）","不限時：只有回應和發動技能限 10 秒。\n標準：每次行動 60 秒。快速：30 秒。\n時間到由電腦代為決定那一次。"],["全玩家自選（連線）","房主可以開放每個人秘密選擇想要的陣營或角色。太多人選同一個時抽籤決定。"],["斷線（連線）","有人斷線時全場暫停並等他回來，房主可以讓電腦暫時接手。用同樣的名字重新加入就能回到座位。"]];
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
let q=["第 3 張紅色和第 3 張黑色是同一張混色牌，算贏還是死？","算贏。勝利優先於死亡。","被鎖定了，還能用什麼牌？","可以用識破擋掉鎖定、用調包換掉內容。但不能轉移，情報傳到面前就要收。","截獲之後一定要收嗎？","不一定。不收的話，情報會回到原本的路線繼續傳。","破譯看完內容，一定要收嗎？","不用，看完還是可以拒收。猜中顏色可以公開並抽 1 張牌；不公開就不能抽。","燒毀可以燒紅色或藍色情報嗎？","不行，只能燒黑色。混色牌也算黑色，可以燒。","識破可以擋角色技能嗎？","不行，識破只能擋功能卡。","真偽莫辨算傳出情報嗎？","不算，這回合還是要再傳 1 張，記得留一張手牌。","用真偽莫辨或博弈害死人，算誰殺的？","算使用的人親手殺死，會影響和殺人有關的任務。","試探的結果可以說謊嗎？","一般角色不行，系統會照身份執行。只有老鬼翻開後可以用「城府」隱瞞。","為什麼明明達成條件，卻是蝮蛇贏？","打醬油的蝮蛇活著，而且整局沒有人死亡時，他會奪走勝利、獨自獲勝。"];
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
return $init(new HelpPage_Info(),$o1=>{$o1.When="情報傳遞途中";$o1.Effect="用這張調包換掉傳遞中的情報，原本的情報進棄牌堆。";$o1.Notes=["換上去的調包牌面朝上，大家都看得到顏色。","傳遞方式和路線都不變，收不收仍由對方決定。","所以手上這張調包是什麼顏色很重要。"];$o1.Title="對手差 1 張紅色就要贏了";$o1.Shots=[new HelpPage_Shot("紅色情報正傳到電腦2 面前，他收下就獲勝。",((g)=>{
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
return $init(new HelpPage_Info(),$o1=>{$o1.When="有人使用功能卡時";$o1.Effect="讓一張正在使用的功能卡無效。";$o1.Notes=["識破也可以再被識破。","擋不了角色技能。","大家輪流疊牌回應，最後打出的牌最先生效。"];$o1.Title="識破，又被別人識破";$o1.Shots=[new HelpPage_Shot("電腦1 對你使用鎖定。",((g)=>{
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
return $init(new HelpPage_Info(),$o1=>{$o1.When="自己的出牌階段";$o1.Effect="蓋著交給一個人，只有他看得到內容，並照自己的身份執行。";$o1.Notes=["牌上寫著一種身份：猜中就照牌上抽牌或棄牌，沒中就要說出指定台詞。","你會從他的反應知道他是不是那個身份。","用完就移出這局遊戲。"];$o1.Title="找出誰是潛伏戰線";$o1.Shots=[new HelpPage_Shot("你把試探蓋著交給電腦2，牌上猜的是潛伏戰線。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,CardArt.Back(42),70,78,(-6));
HelpPage.Arrow(g,120,98,156,74,Theme.Brass);
})),new HelpPage_Shot("只有電腦2 看得到內容。猜中的話要棄 1 張牌。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Probe,CardColor.Red,Trans.Cipher,48),88,66,0);
HelpPage.Tag(g,"猜中：棄 1 張",168,134,Theme.BrassDark);
})),new HelpPage_Shot("他真的棄了 1 張牌，你就知道他是潛伏戰線。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Decode,CardColor.Blue,Trans.Cipher,40),90,80,10);
HelpPage.Tag(g,"潛伏戰線",180,6,Theme.Red);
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
return $init(new HelpPage_Info(),$o1=>{$o1.When="別人回合的傳遞途中";$o1.Effect="讓傳遞中的情報改傳到自己面前。";$o1.Notes=["可以看情況不收，情報會回到原本的路線。","多人截獲時，最後打出的先生效。"];$o1.Title="搶下自己需要的情報";$o1.Shots=[new HelpPage_Shot("電腦1 傳出紅色文本，正要經過電腦2。你是潛伏戰線，只差 1 張。",((g)=>{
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
return $init(new HelpPage_Info(),$o1=>{$o1.When="只能當情報傳出";$o1.Effect="收下的人依身份決定能不能抽 1 張牌。";$o1.Notes=["紅色：軍情局、打醬油的可以抽。","藍色：潛伏戰線、打醬油的可以抽。","黑色：潛伏戰線、軍情局可以抽。","別人不能回應這個抽牌效果。"];$o1.Title="用來打聽身份";$o1.Shots=[new HelpPage_Shot("你傳出紅色的公開文件，電腦2 收下。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Doc,CardColor.Red,Trans.Text,46),70,76,(-4));
HelpPage.Arrow(g,122,98,156,74,Theme.Brass);
})),new HelpPage_Shot("紅色是軍情局、打醬油的才能抽牌，他抽了 1 張。",((g)=>{
HelpPage.Table(g);
HelpPage.Put(g,up(Func.Doc,CardColor.Red,Trans.Text,42),62,76,0);
HelpPage.Put(g,CardArt.Back(38),128,82,6);
HelpPage.Tag(g,"抽 1 張",180,6,Theme.Good);
})),new HelpPage_Shot("所以你知道，電腦2 不是潛伏戰線。",((g)=>{
HelpPage.Table(g);
HelpPage.Tag(g,"不是潛伏戰線",112,104,Theme.BrassDark);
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
class Session{
 static room=null;
 static link=null;
 static get IsHost(){
return Session.room!=null;
}
 static Single=false;
 static Lobby=null;
 static Game=null;
 static LoadDeck(file){
return Deck.Load(IOPath.Combine(AppDomain.CurrentDomain.BaseDirectory,"Data",file));
}
 static StartHost(single,port){
Session.Leave();
let r=$init(new Room(single,(()=>Session.LoadDeck("cards.csv"))),$o1=>{$o1.LoadMixed=(()=>Session.LoadDeck("cards_混色.csv"));});
let o=Settings.Lobby;
r.Preset(o[0],o[1]===1,o[2]===1,o[3]===1,o[4],o[5]===1,o[6]===1);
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
case "reject":case "closed":
Session.Leave();
App.Win.Show(new MenuPage(m.Text));
return;
case "lobby":
Session.Game=null;
if(Session.Lobby==null){
Session.Lobby=new LobbyPage();
App.Win.Show(Session.Lobby);
}
Session.Lobby.Update(m);
return;
}
if(Session.Game==null){
Session.Lobby=null;
Session.Game=new GamePage();
App.Win.Show(Session.Game);
}
Session.Game.On(m);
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
if(r!=null){r.Stop();}
if(l!=null){l.Close();}
}
}
$lazy(Session,{
 WantRole:()=>Role.None,
 WantFaction:()=>Faction.None});
class MenuPage extends Canvas{
 name=MenuPage.Box(Settings.Name,260);
 ip=MenuPage.Box(new URLSearchParams(location.search).get("room")??Settings.LastIp,260);
 port=MenuPage.Box($T.Int32_ToString(Settings.Port),100);
 status=Theme.Text("",18,Theme.Bad);
 static Box(s,w){
return $init(new TextBox(),$o1=>{$o1.Text=s;$o1.Width=w;$o1.Height=40;$o1.FontSize=19;$o1.MaxLength=60;$o1.VerticalContentAlignment=VerticalAlignment.Center;$o1.Background=Theme.Ink;$o1.Foreground=Theme.Paper;$o1.CaretBrush=Theme.Paper;$o1.BorderBrush=Theme.Line;$o1.Padding=new Thickness(8,0,8,0);$o1.FontFamily=Theme.Font;});
}
 Fan(i,x,y,angle){
i.RenderTransformOrigin=new Point(0.5,0.5);
i.RenderTransform=new RotateTransform(angle);
Theme.At(i,x,y,this);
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
 constructor(message){super();this.Background=Theme.Felt;
let t=Theme.Text("諜戰情報",104,Theme.Paper,true);
t.FontFamily=Theme.Kai;
Theme.At(t,92,78,this);
Theme.At(Theme.Text("潛伏戰線與軍情局的情報攻防",26,Theme.Brass),104,214,this);
let ver=$init(new Border(),$o1=>{$o1.Child=Theme.Text("版本 "+$s(GameVersion.Text)+"　"+$s("2027-01-01"),20,Theme.InkText,true);$o1.Background=Theme.Brass;$o1.CornerRadius=new CornerRadius(6);$o1.Padding=new Thickness(12,3,12,5);});
Theme.At(ver,104,258,this);
this.Fan(CardArt.RoleCard(Role.LaoQiang,230),110,334,(-11));
this.Fan(CardArt.RoleCard(Role.LaoGui,230),270,306,(-2));
this.Fan(CardArt.Front($init(new Card(),$o1=>{$o1.Func=Func.Decode;$o1.Color=CardColor.Blue;$o1.Trans=Trans.Cipher;}),230),430,322,8);
let box=$init(new StackPanel(),$o1=>{$o1.Width=520;});
Theme.At(box,820,84,this);
box.Children.Add(MenuPage.Row("你的名字",this.name));
box.Children.Add(MenuPage.Gap(Theme.Button("單機對戰",(()=>this.Host(true)),Theme.Red,24,520,62),26));
box.Children.Add(MenuPage.Gap(Theme.Button("建立線上房間",(()=>this.Host(false)),Theme.Blue,24,520,62),14));
box.Children.Add(MenuPage.Gap(MenuPage.Row("房號",this.ip),26));

box.Children.Add(MenuPage.Gap(Theme.Button("加入房間",$m(this,"Join"),Theme.PanelHi,24,520,62),14));
let books=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;});
let menu=(()=>App.Win.Show(new MenuPage(null)));
box.Children.Add(MenuPage.Gap(books,14));
let help=Theme.Button("遊戲說明",(()=>App.Win.Show(new HelpPage(menu))),Theme.BrassDark,22,253,52);
help.Margin=new Thickness(0,0,14,0);
books.Children.Add(help);
books.Children.Add(Theme.Button("角色圖鑑",(()=>App.Win.Show(new CodexPage(menu))),Theme.BrassDark,22,253,52));
this.status.Text=(message??"");
this.status.Height=52;
box.Children.Add(MenuPage.Gap(this.status,12));
box.Children.Add(MenuPage.Gap(MenuPage.SettingsPanel(),6));
$ev(this.name,"TextChanged",((s,e)=>{
Settings.Name=$T.String_Trim(this.name.Text);
}));}
}
class LobbyPage extends Canvas{
 rows=$init(new StackPanel(),$o1=>{$o1.Width=760;});
 right=$init(new StackPanel(),$o1=>{$o1.Width=400;});
 msg=Theme.Text("",18,Theme.Bad);
 static Box(page,title){
let sp=$init(new StackPanel(),$o1=>{$o1.Margin=new Thickness(18,10,10,12);});
let t=Theme.Text(title,18,Theme.Brass,true);
t.Margin=new Thickness(0,0,0,8);
sp.Children.Add(t);
page.Children.Add($init(new Border(),$o1=>{$o1.Child=sp;$o1.Width=400;$o1.Margin=new Thickness(0,0,0,10);$o1.Background=Theme.Panel;$o1.BorderBrush=Theme.Line;$o1.BorderThickness=new Thickness(1.5);$o1.CornerRadius=new CornerRadius(8);}));
return sp;
}
 Update(m){
this.$last=m;let host=m.Lobby[m.Seat].Host;
let now=Variant.All[m.Value];
let useRoles=!now.Simple||m.Value2===1,mine=!Session.Single&&(m.PickFaction||m.PickRole);
if(mine&&(m.WantFaction!==Session.WantFaction||m.WantRole!==Session.WantRole)){LobbyPage.SendWant();}
if(host){Settings.KeepLobby([m.Value,m.Value2,m.Mixed?1:0,m.Supply?1:0,m.Time,m.PickFaction?1:0,m.PickRole?1:0]);}
this.rows.Children.Clear();
this.right.Children.Clear();
for(let i=0;i<m.Lobby.length;i++){this.rows.Children.Add(this.SeatRow(i,m.Lobby[i],host,i===m.Seat,Math.min(82,(mine?548:640)/m.Lobby.length-8)));}
if(mine){this.NetPick(m,now,useRoles);}
let page=this.right;
let right1=LobbyPage.Box(page,"人數"),right2=LobbyPage.Box(page,"規則"),right3=Session.Single?LobbyPage.Box(page,"我的選擇"):LobbyPage.Box(page,"連線");
let grid=$init(new WrapPanel(),$o1=>{$o1.Width=372;});
for(let i=0;i<Variant.All.length;i++){
let k=i;
let on=i===m.Value;
let b=Theme.Button(Variant.All[i].Name,(()=>{
if(host&&!on){Session.Send($init(new Msg(),$o1=>{$o1.Kind="variant";$o1.Value=k;}));}
}),on?Theme.BrassDark:Theme.PanelHi,17,115,38);
b.Padding=new Thickness(4,0,4,0);
b.Margin=new Thickness(0,0,9,7);
if(!host){b.IsEnabled=false;}
grid.Children.Add(b);
}
right1.Children.Add(grid);
let info=Theme.Text($s(now.Describe())+$s((now.Simple?"":"\n打醬油的要完成角色牌上的機密任務，個人獲勝")),16,Theme.Paper);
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
right2.Children.Add(mx);
let su=$init(new CheckBox(),$o1=>{$o1.IsChecked=m.Supply&&useRoles;$o1.IsEnabled=host&&useRoles;$o1.Content=Theme.Text("專長補給（技能要用的牌保證抽得到）",18,useRoles?Theme.Paper:Theme.Dim);$o1.VerticalContentAlignment=VerticalAlignment.Center;$o1.Margin=new Thickness(0,10,0,0);$o1.ToolTip="起手 3 張一定有一張，之後每兩次回合抽牌至少進一張。抽牌張數不變。\n柒佰：鎖定　致命香水：鎖定或調虎離山　情報處長、六姐、戴笠：試探　譯電員：破譯或識破";});
$ev(su,"Click",((o,e)=>Session.Send($init(new Msg(),$o1=>{$o1.Kind="supply";$o1.Value=su.IsChecked===true?1:0;}))));
right2.Children.Add(su);
if(!Session.Single){
let tm=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;$o1.Margin=new Thickness(0,10,0,0);});
right2.Children.Add(tm);
let tl=Theme.Text("出牌時間",18,Theme.Dim);
tl.VerticalAlignment=VerticalAlignment.Center;
tl.Margin=new Thickness(0,0,10,0);
tm.Children.Add(tl);
let tw=["不限時","標準","快速"];
for(let i=0;i<tw.length;i++){
let k=i;
let on=m.Time===k;
let t=Room.Times[k];
let b=Theme.Button(tw[k],(()=>{
if(host&&!on){Session.Send($init(new Msg(),$o1=>{$o1.Kind="time";$o1.Value=k;}));}
}),on?Theme.BrassDark:Theme.PanelHi,16,84,34);
b.Padding=new Thickness(2,0,2,0);
b.Margin=new Thickness(0,0,8,0);
if(!host){b.IsEnabled=false;}
b.ToolTip=k===0?"只有回應和發動技能限 "+10+" 秒，其他不限時。":"每次行動 "+t[0]+" 秒，接收、選目標、選牌 "+t[1]+" 秒，選角色、換手牌 "+t[2]+" 秒。\n時間到由電腦代為決定那一次。";
tm.Children.Add(b);
}
}
if(!Session.Single){
let pr=$init(new StackPanel(),$o1=>{$o1.Orientation=Orientation.Horizontal;$o1.Margin=new Thickness(0,10,0,0);});
right2.Children.Add(pr);
pr.Children.Add(Theme.Text("全玩家自選",18,Theme.Dim));
let tick=((word,kind,on,can,tip)=>{
let c=$init(new CheckBox(),$o1=>{$o1.IsChecked=on;$o1.IsEnabled=host&&can;$o1.Content=Theme.Text(word,18,can?Theme.Paper:Theme.Dim);$o1.VerticalContentAlignment=VerticalAlignment.Center;$o1.Margin=new Thickness(18,0,0,0);$o1.ToolTip=tip;});
$ev(c,"Click",((o,e)=>Session.Send($init(new Msg(),$o1=>{$o1.Kind=kind;$o1.Value=c.IsChecked===true?1:0;}))));
pr.Children.Add(c);
});
tick("陣營","pickfaction",m.PickFaction,true,"每位玩家可以秘密選擇想要的陣營，想要的人超過名額時抽籤。");
tick("角色","pickrole",m.PickRole,useRoles,"每位玩家可以指定角色，多人選同一位時抽籤，沒抽中的照一般方式選角色。");
}
if(host&&!Session.Single){
let h=Theme.Text("把邀請連結或房號傳給朋友",18,Theme.Dim);
h.Margin=new Thickness(0,0,0,2);
right3.Children.Add(h);
for(let s of $it(LobbyPage.LocalIps())){right3.Children.Add($init(new TextBox(),$o1=>{$o1.Text=s;$o1.IsReadOnly=true;$o1.FontSize=21;$o1.FontWeight=FontWeights.Bold;$o1.Foreground=Theme.Brass;$o1.Background=Brushes.Transparent;$o1.BorderThickness=new Thickness(0);$o1.FontFamily=Theme.Mono;}));}
if(Net.code){const b=Theme.Button("複製邀請連結",()=>Net.copy(),Theme.Blue,18,368,38);b.Margin=new Thickness(0,6,0,0);right3.Children.Add(b);}
}
if(Session.Single){this.SoloPick(right3,now,useRoles);}
this.msg.Text=(m.Text??(host?"":"等待房主開始遊戲"));
this.msg.Foreground=m.Text!=null?Theme.Bad:Theme.Dim;
this.msg.Margin=new Thickness(0,2,0,4);
page.Children.Add(this.msg);
if(host){page.Children.Add(Theme.Button("開始遊戲",(()=>LobbyPage.Start(now,m.Value2===1)),Theme.Red,26,400,56));}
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
for(let b of $it(l)){b.Background=b.Tag===Session.WantFaction?Theme.BrassDark:Theme.PanelHi;}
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
c.Children.Add(r===Role.None?CardArt.Back(114):CardArt.RoleCard(r,114));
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
}),on?Theme.BrassDark:Theme.PanelHi,16,NaN,40);
b.Padding=new Thickness(12,0,12,0);
b.Margin=new Thickness(8,0,0,0);
return b;
}
 static LocalIps(){return [Net.code||Net.status];}
 constructor(){super();this.Background=Theme.Felt;
let t=Theme.Text(Session.Single?"單機對戰":"等候室",54,Theme.Paper,true);
t.FontFamily=Theme.Kai;
Theme.At(t,80,50,this);
Theme.At(this.rows,80,160,this);
Theme.At(this.right,910,52,this);}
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
if($C.tryGet(d,"AutoSkip",{get v(){return s;},set v($){s=$;}},null)){Settings.AutoSkip=s!=="0";}
if($C.tryGet(d,"Lobby",{get v(){return s;},set v($){s=$;}},null)){
let l=$L.ToArray($L.Select($T.String_Split(s,[","]),((q)=>{
let k;
return $T.Int32_TryParse(q,{get v(){return k;},set v($){k=$;}})?k:0;
})));
if(l.length===Settings.Lobby.length&&l[0]>=0&&l[0]<Variant.All.length){Settings.Lobby=l;}
}
}catch($e){{}}
}
 static Save(){
try{
File.WriteAllLines(Settings.FilePath,["Name="+$s(Settings.Name),"LastIp="+$s(Settings.LastIp),"Port="+Settings.Port,"Volume="+$s($T.Double_ToString(Settings.Volume,Settings.C)),"Speed="+$s($T.Double_ToString(Settings.Speed,Settings.C)),"TextScale="+$s($T.Double_ToString(Settings.TextScale,Settings.C)),"AutoSkip="+$s((Settings.AutoSkip?"1":"0")),"Lobby="+$s($T.String_Join(",",Settings.Lobby))]);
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
 Lobby:()=>[2,0,0,0,0,0,0],
 AutoSkip:()=>true,
 C:()=>CultureInfo.InvariantCulture});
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
return f===Faction.Lurker?Theme.Red:f===Faction.Bureau?Theme.Blue:f===Faction.Bystander?Theme.BrassDark:Theme.Black;
}
 static Text(s,size,color=null,bold=false){
return $init(new TextBlock(),$o1=>{$o1.Text=s;$o1.FontSize=size;$o1.Foreground=(color??Theme.Paper);$o1.FontWeight=bold?FontWeights.Bold:FontWeights.Normal;$o1.FontFamily=Theme.Font;$o1.TextWrapping=TextWrapping.Wrap;});
}
 static Center(t,width){
t.TextAlignment=TextAlignment.Center;
t.HorizontalAlignment=HorizontalAlignment.Center;
return $init(new Border(),$o1=>{$o1.Width=width;$o1.Child=t;});
}
 static Button(s,click,bg=null,size=18,width=NaN,height=44){
let t=Theme.Text(s,size,Theme.Paper,true);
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
 Bad:()=>Theme.B("#D8555B")});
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

Object.assign($types,{AiBrain,Card,Names,Deck,Emotes,GameOverException,PlayerState,Engine,Engine_Item,Engine_Transit,GameVersion,ProbeRecord,GameEvent,Option,Ask,Answer,SeatView,TransitView,StackView,PlayerView,LobbySeat,Msg,Wire,LocalLink,RemoteLink,RoleInfo,Roles,Variant,Room,Room_Seat,Room_In,Room_Stopped,Room_Reply,Anim,Anim_T,App,MainWindow,CardArt,CodexPage,GamePage,GamePage_Sprite,UiExt,HelpPage,HelpPage_Info,HelpPage_Shot,Session,MenuPage,LobbyPage,Settings,Stats,Stats_Record1,Theme,GamePage_BrokenCard,BrokenCard_Piece});
// ---------- 網頁版專用的調整 ----------
Wire.ToLine = m => JSON.stringify(m, (k, v) => k === 'Seen' ? undefined : v);      // Seen 只有房主端知道，不傳給玩家
Wire.FromLine = s => $hydrate(Msg, JSON.parse(s));
Deck.Load = p => Deck.Parse(DECKS[p.split('/').pop()], p.split('/').pop());
(() => {
    App.Main(); globalThis.SpyGame = { Session, Settings, App, GameVersion, Net };
    addEventListener('pagehide', () => { Settings.Save(); for (const p of $peers) p.destroy(); });      // 關閉分頁時立刻斷線，對方不必等心跳逾時
    addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
    addEventListener('beforeunload', e => { if (Session.Game || Session.Lobby && !Session.Single) { e.preventDefault(); e.returnValue = ''; } });
    addEventListener('contextmenu', e => { if (!(e.target instanceof HTMLInputElement)) e.preventDefault(); });
    for (const f of IMAGES) { const i = new window.Image(); i.src = $asset('Images/' + f); }
    const b = document.getElementById('load'); if (b) b.remove();
})();


})();
