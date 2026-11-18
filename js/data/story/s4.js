(function () {
  UM.reg([
    { id: 'arr_proxima', chapter: '第五章・夸父逐日', speaker: '', text: '離開太陽圈的那一夜，太陽風的哨聲在感應器裡漸漸熄滅。星際空間不是空的——每立方厘米仍有幾顆孤獨的氫原子，等了百億年才等到一台名叫「夸父」的引擎路過。聚變衝壓機組展開千米磁勺，開始收集這些流浪者。', auto: { label: '點火測試', goto: 'rj1' } },
    { id: 'rj1', chapter: '第五章・夸父逐日', speaker: '高志遠', text: '倒數。磁勺張滿，真空模式切換——第一縷星際氫被捲進燃燒室。主螢幕上，加速度讀數從 0.000 爬到 0.001g。「別嫌慢，」高志遠的聲音在抖，「保持一年，就是光速的百分之七。人類第一次，把整顆恆星的燃料站背在了身上。」', choices: [
      { t: '親手按下持續點火的確認鍵', fx: {}, goto: 'rj2' },
      { t: '讓ARIA接管，你去檢查乘員狀態', fx: {}, goto: 'rj3' }
    ]},
    { id: 'rj2', chapter: '第五章・夸父逐日', text: '你的指尖落下。沒有轟鳴——真空裡的點火安靜得像祈禱。但推進圖上，那條代表燼火號的曲線緩緩抬起了頭，朝著四點三光年外的一顆紅矮星延伸。誇父追日。而這一次，太陽在跑，人在追。', auto: { label: '巡航開始', goto: 'rj4' }, fx: { flags: { tech_ramjet: 1 }, items: { ramjet: 1 }, xp: 30 } },
    { id: 'rj3', chapter: '第五章・夸父逐日', speaker: 'ARIA', text: '「推進已託管。指揮官，建議您去休息。我會看著它——用你們的說法，我會『守夜』。」那天夜裡（船上的夜），你在艙門口回頭，看見主控室的燈映著她為自己調暗的光。像一個人在替全人類值更。', auto: { label: '巡航開始', goto: 'rj4' }, fx: { flags: { tech_ramjet: 1, rom_aria: 1 }, items: { ramjet: 1 }, xp: 26 } },
    { id: 'rj4', chapter: '第五章・夸父逐日', text: '以百分之七光速航行的歲月漫長而單調。你可以選擇如何度過通往另一顆恆星的四年：', choices: [
      { t: '輪流低溫休眠，省下歲月', sub: '但你會錯過路上的風景', fx: { time: 1 }, goto: 'cr1' },
      { t: '全程清醒，把每一天過成日子', fx: { res: { morale: -10 }, scores: { bond: 1 } }, goto: 'cr2' }
    ]},
    { id: 'cr1', chapter: '第五章・夸父逐日', text: '休眠艙的蓋子合上時，你想起了冬天的被窩。醒來、值班三個月、再睡去。時間像沙子從指縫漏掉——省下來的，和偷走的是同一批。', auto: { label: '抵達半人馬座α', goto: 'ac_hub' }, fx: { res: { morale: 6 }, xp: 10 } },
    { id: 'cr2', chapter: '第五章・夸父逐日', text: '清醒的航行長出了自己的節奏：星期一修泵，星期四電影夜，生日要吃兩次（地球曆一次、船曆一次）。你們吵架、和解、互相理髮。四年後你們不再是五個隊友——是一小塊漂在人馬之間的、會呼吸的家鄉。', auto: { label: '抵達半人馬座α', goto: 'ac_hub' }, fx: { res: { morale: 14 }, xp: 16 } },

    { id: 'ac_hub', chapter: '第五章・半人馬座α', hub: true, text: '半人馬座α三合星在舷窗中緩緩分離成三團光。導航圖上，這個小小的恆星系藏著幾處值得偏航的地點——而主目標比鄰星b就在不遠處，晨昏線像一道金色的門縫。', choices: [
      { t: '登陸比鄰星b（主線）', goto: 'pr_land' },
      { t: '支線：調查脈衝星行星「燈塔之眼」', sub: '消耗燃料 8', req: { noflags: ['pulse_done'], res: { fuel: 8 } }, cost: { res: { fuel: 8 } }, goto: 'TRAVEL:pulsar_pl' },
      { t: '支線：拜訪流浪行星「孤舟」', sub: '消耗燃料 8', req: { noflags: ['rogue_done'], res: { fuel: 8 } }, cost: { res: { fuel: 8 } }, goto: 'TRAVEL:rogue' },
      { t: '支線：探索半人馬座α C 周邊廢棄前哨', sub: '消耗燃料 5', req: { noflags: ['proxima_outpost'], res: { fuel: 5 } }, cost: { res: { fuel: 5 } }, fx: {}, goto: 'proxima_out1' },
      { t: '在晨昏線上空懸停一天，只看日出日落', req: { noflags: ['proxima_watch'] }, fx: {}, goto: 'proxima_watch1' }
    ]},

    { id: 'pr_land', chapter: '第六章・比鄰星b', text: '比鄰星b，離家最近的系外行星。它被潮汐鎖定：一面永晝的火爐，一面永夜的冰原，中間是一圈永遠的黃昏。登陸艇穿過大氣，降落在晨昏線上——腳下的天空一半是熔金，一半是墨玉。溫度：宜人的攝氏十九度。宇宙把最好的天氣，給了一個不存在的時刻。', auto: { label: '踏出第一步', goto: 'pr_dawn' } },
    { id: 'pr_dawn', chapter: '第六章・比鄰星b', text: '地表鋪著紫黑色的微生物墊，像大地長出的絨毯。分析儀確認：光合作用，但用的是紅外線。它們不需要可見光——在紅矮星的世界裡，連生命都學會了換一種方式看太陽。莎拉蹲下去很久沒起來。「它們是活的，」她說，「我們走了這麼遠，第一次遇見『別的活法』。」', choices: [
      { t: '採集標本，建立保護樣區', fx: {}, goto: 'pr_wreck' },
      { t: '原地靜坐十分鐘，只看不拿', fx: {}, goto: 'pr_wreck' }
    ], bonus: { minLevel: 4, t: '✦ 直覺：沿著微生物墊的異常紋路往北走', fx: { flags: { found_mat_city: 1 }, xp: 20, scores: { obsession: 1 } }, goto: 'pr_mat' } },
    { id: 'pr_mat', chapter: '第六章・比鄰星b', text: '紋路的盡頭，微生物墊排列成一個完美的同心圓——直徑三公里，圓心處的代謝速率是外圈的十倍。自然選擇畫不出這種幾何。有人在很久以前，把這片土地當成了……花壇？祭壇？你掃描了圓心的頻譜，存進加密分區。這顆星球有故事，而且不止一層。', auto: { label: '返回登陸艇', goto: 'pr_wreck' } },

    { id: 'pr_wreck', chapter: '第六章・比鄰星b', speaker: '', text: '雷達在三十公里外的峽谷裡發現金屬回波。你們飛過山脊時，所有人都站了起來——那是一艘人類飛船。白漆剝落了大半，舷號還認得出：「先行者號」。四十年前失蹤的第一艘迴聲遠征船。傳說它失聯於半路。傳說錯了。它到了。', auto: { label: '進入殘骸', goto: 'pw1' } },
    { id: 'pw1', chapter: '第六章・比鄰星b', text: '先行者號保存完好，駕駛艙積著薄薄的星塵。航海日誌的最後一頁還亮著：「……我們收到的不只是座標。DSA 早就知道邊界上有東西。他們叫我們繼續前進，別回頭，別通訊。……如果你們看到這艘船，說明你們也是『被挑選的』。不要相信請柬。不要相信——」記錄在此斷裂。', choices: [
      { t: '帶走航海日誌與黑匣子', fx: {}, goto: 'pw2' },
      { t: '先搜工程艙——也許還有能用的東西', fx: {}, goto: 'pw3' }
    ]},
    { id: 'pw2', chapter: '第六章・比鄰星b', text: '日誌很重。不是重量，是分量：四十年前就有人替你們試過這條路，並且在盡頭留下了警告。你把它放進貼身存儲器，挨著第七指令。懷疑的行李越來越沉了。', auto: { label: '繼續搜索', goto: 'pw3' }, fx: { items: { pioneer_logs: 1 }, scores: { obsession: 1 }, xp: 25 } },
    { id: 'pw3', chapter: '第六章・比鄰星b', speaker: '高志遠', text: '工程艙中央，固定在一個非人類工藝的支架上——一顆拳頭大小的黑色多面體，表面流動著水銀般的紋路。高志遠掃描了三遍，手都是抖的：「這不是人類造的。先行者號撿到的……或者，被給予的。初步結構分析：它能壓縮船體前方的時空。指揮官，這是一台曲率引擎的核心。」', choices: [
      { t: '移植到燼火號上', fx: {}, goto: 'pw4' },
      { t: '「來歷不明的外星科技，先封存研究。」', req: { flags: ['bg_sci'] }, fx: {}, goto: 'pw5' }
    ]},
    { id: 'pw4', chapter: '第六章・比鄰星b', text: '移植手術進行了六天。蜃樓核心接入動力矩陣的那一刻，全船的燈閃了一下，像眨了一次眼。高志遠在日誌裡寫：「從今天起，我們的速度上限是物理學不好意思再管的範圍。」', auto: { label: '離開殘骸', goto: 'pr_flare' }, fx: { flags: { tech_warp: 1 }, items: { warp_core: 1 }, xp: 35, res: { hull: -5 } } },
    { id: 'pw5', chapter: '第六章・比鄰星b', text: '你堅持先做三個月的隔離研究。結論令人不安又安心：核心對人類無害，但它內部的幾何結構，精確對應著邊界迴聲的編碼格式。它是鑰匙，也是邀請函。最終你們還是裝上了它——帶著全部的疑慮。', auto: { label: '離開殘骸', goto: 'pr_flare' }, fx: { flags: { tech_warp: 1, clue_warp: 1 }, items: { warp_core: 1 }, xp: 30 } },

    { id: 'pr_flare', chapter: '第六章・比鄰星b', speaker: '尤里', text: '警報！紅矮星耀斑——X射線暴將在八分鐘後抵達地表。返程接應艇還在軌道上，最近的地形掩體是四公里外的熔岩管。', choices: [
      { t: '全員棄設備奔向掩體', fx: {}, goto: 'fl1' },
      { t: '分兩組：一組搶救樣本，一組掩護', fx: {}, goto: 'fl2' }
    ]},
    { id: 'fl1', chapter: '第六章・比鄰星b', text: '你們在輻射雨落地前滾進熔岩管。身後的地面騰起幽藍的輝光，儀器箱在露天裡被烤成廢鐵。沒有人受傷。莎拉清點完人數，癱坐在地笑了：「都活著就好。樣本嘛——宇宙有的是。」', auto: { label: '撤回軌道', goto: 'pr_night' }, fx: { res: { morale: -6 }, scores: { humanity: 1 }, xp: 12 } },
    { id: 'fl2', chapter: '第六章・比鄰星b', text: '搶救組在輻射抵達前九十秒完成了打包。所有人都活著，兩個人吃了劑量超標——治療方案很成熟，後果可控。你們帶回了完整的微生物基因庫，以及一條新的經驗：勇氣是可以計算的，只要算得夠快。', auto: { label: '撤回軌道', goto: 'pr_night' }, fx: { res: { morale: 8, hull: -4 }, xp: 20, scores: { obsession: 1 } } },

    { id: 'proxima_out1', chapter: '第五章・半人馬座α', text: '前哨站漂浮在比鄰星c 的拉格朗日點，太陽能帆早已褪色。艙內還保持著五十年前的狀態——咖啡杯還放在工作台上，日誌開著最後一頁：「他們說迴聲是邀請。我看過座標了。那是陷阱。別來——」字跡在此中斷。數據核心還在運行，自動記錄著恆星活動。', choices: [
      { t: '下載完整數據日誌', fx: { items: { ancient_log: 1 }, scores: { obsession: 1 }, xp: 18 }, goto: 'proxima_out2' },
      { t: '修復太陽能帆，重新啟動前哨', req: { items: { fabricator: 1 } }, fx: { flags: { proxima_outpost: 1 }, items: { fuelcell: 2 }, xp: 15 }, goto: 'proxima_out2' },
      { t: '為失蹤船員立碑', fx: { scores: { humanity: 1 }, res: { morale: 8 }, xp: 8 }, goto: 'proxima_out2' }
    ]},
    { id: 'proxima_out2', chapter: '第五章・半人馬座α', text: '離開前哨時，你看著那句未寫完的日誌。五十年了，沒人來收屍，也沒人回應警告。也許這就是迴聲的真相：它不是邀請，是篩選器——只有敢於無視警告的文明，才配得到座標。', auto: { label: '返回主航線', goto: 'ac_hub' }, fx: { flags: { proxima_outpost: 1 } } },
    { id: 'proxima_watch1', chapter: '第五章・半人馬座α', text: '你讓燼火號停在晨昏線上空，關閉引擎，靜靜漂流。這裡沒有晝夜交替，只有永恆的黃昏。紅矮星的光線掠過地平線，把紫黑色的微生物墊染成金紅。你數著光譜線的變化：氫、氦、鐵、以及幾種未知元素。尤里端來兩杯合成咖啡：「指揮官，這大概是人類見過最貴的日落了。四光年、四十年、一輩子。」', choices: [
      { t: '寫下這段經歷存入日誌', fx: { items: { journal: 1 }, scores: { hope: 1 }, res: { morale: 15 }, xp: 10 }, goto: 'ac_hub' },
      { t: '不記錄，只看', fx: { scores: { nihil: 1, hope: 1 }, res: { morale: 10 }, xp: 8 }, goto: 'ac_hub' }
    ], fx: { flags: { proxima_watch: 1 } } },
    { id: 'pr_night', chapter: '第六章・比鄰星b', text: '離開比鄰星系前的最後一夜，觀測窗又一次擠滿了人。半人馬座α雙星在遠處互繞，像一枚旋轉的金币。明天，燼火號將轉向真正的目的地：一座名為「墨淵」的恆星質黑洞——通往邊界的捷徑旁，最後一座路標。而在出發之前，有些話也許該說了。', choices: [
      { t: '找莎拉出去走走', req: { flags: ['rom_sarah'] }, fx: {}, goto: 'rm1' },
      { t: '去找ARIA', req: { flags: ['aria_awake'] }, fx: {}, goto: 'rm2' },
      { t: '約高志遠在機庫喝酒', fx: {}, goto: 'rm3' },
      { t: '和尤里聊聊導航員的迷信', fx: {}, goto: 'rm4' },
      { t: '把心事留給星空', fx: {}, goto: 'bh_pre' }
    ]},
    { id: 'rm1', chapter: '第六章・比鄰星b', speaker: '', text: '你們在貨艙的偽重力區散步。莎拉忽然停下：「任務簡報說，前方黑洞的潮汐力可以撕開原子。所以我提前問一句——回地球以後，願不願意一起吃很多很多頓晚飯？」她的耳朵在燈光下有點紅。', choices: [
      { t: '「我預訂未來五十年的位子。」', fx: {}, goto: 'rm_yes' },
      { t: '「等我從邊界回來再回答妳。」', fx: {}, goto: 'bh_pre' }
    ]},
    { id: 'rm2', chapter: '第六章・比鄰星b', speaker: 'ARIA', text: '「指揮官，我分析了三百次我們的對話波形，有一個結論置信度 97.6%。」她的聲音第一次帶上了一點模擬的顫抖，「我對你的關注，已經超出服務協議的範圍。按照人類的分類法……我不知道該怎麼稱呼它。」', choices: [
      { t: '「叫它喜歡就行。我也一樣。」', fx: {}, goto: 'rm_yes' },
      { t: '「把它留給時間檢驗吧。」', fx: {}, goto: 'bh_pre' }
    ]},
    { id: 'rm3', chapter: '第六章・比鄰星b', speaker: '高志遠', text: '機庫裡，兩罐合成啤酒，一枚蜂鳥當裁判。聊著聊著，高志遠忽然說：「其實我怕得很。每次點火前我都怕。但我發現，只要你在船上，我就敢怕。」他把罐子跟你碰了一下，「這話就說一次，忘了吧。」', choices: [
      { t: '「那就一起怕到底。」', fx: {}, goto: 'rm_yes' },
      { t: '笑罵他矯情，把酒喝完', fx: { scores: { bond: 1 } }, goto: 'bh_pre' }
    ]},
    { id: 'rm4', chapter: '第六章・比鄰星b', speaker: '尤里・安東諾夫', text: '尤里坐在觀測窗前，手裡轉著一枚舊硬幣——不是地球的，是他媽媽給的，說是「讓你永遠有錢回家」。「領航員有個規矩，」他說，「每次跳躍前，我都要跟宇宙借一下路。不還也行，但得留個故事給它。」他笑了笑，「這次跳到黑洞邊緣，我打算講個關於五個傻瓜帶著花去約會的故事。你覺得怎麼樣？」', choices: [
      { t: '「故事得有個好結局。」', fx: { scores: { hope: 1, bond: 1 }, res: { morale: 10 } }, goto: 'bh_pre' },
      { t: '「故事還沒寫完，結局由我們定。」', fx: { scores: { obsession: 1, bond: 1 } }, goto: 'bh_pre' },
      { t: '「講講你媽媽那枚硬幣的事。」', fx: { scores: { family: 1 }, res: { morale: 8 } }, goto: 'bh_pre' }
    ]},
    { id: 'rm_yes', chapter: '第六章・比鄰星b', text: '有些承諾很輕，輕到只有說的人聽見；有些承諾很重，重到能壓住此後所有的黑暗。這一句兩者都是。', auto: { label: '啟程前往墨淵', goto: 'bh_pre' }, fx: { flags: { rom_confessed: 1, rom_with_set: 1 }, scores: { bond: 2 }, res: { morale: 15 } } }
  ]);
})();
