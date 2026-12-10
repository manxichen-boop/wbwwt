///////////////////////////////////
///// TEXT STRINGS ////////////////
///////////////////////////////////

// Remix: "We Become What We're Told"
// Two languages: English (EN) and Simplified Chinese (ZH).
// Pick with ?lang=en or ?lang=zh in the URL. Default follows the browser.

var textStrings_EN = {

	// Act 1
	"niceHat": "OOH NICE HAT",
	"outtaHere": "yeah git on outta here",
	"getARoom": "GROSS, GO GET A ROOM",
	"notCoolAnymore": "nvm hats aren't cool anymore",
	"tvOnTv": "A TV... ON TV!",
	"cricky": "LIL' CRICKY <3",
	"tooManyCrickets": "okay that's too many crickets",
	"normalPeep": "just a normal peep",
	"normalPeeps": "just some normal peeps",
	"wowNothing": "WOWWEE, IT'S NOTHING",
	"friendsPlaying": "shapes getting along. yawn.",

	// Act 2: shouting (only makes people uneasy)
	"crazySquareAttacks": "SQUARE YELLS AT CIRCLE",
	"justMissed": "oooooh just missed it",
	"somethingInteresting": "(ya gotta catch 'em doing *something* interesting...)",
	"whoIsScreaming": "(ya gotta catch who's screaming at 'em)",
	"circleFearsSquares": "CIRCLES NERVOUS AROUND SQUARES",
	"whoScaresThem": "(ya gotta also catch *who* they're scared by)",
	"areTheyScared": "(ya gotta catch 'em *being* scared by a square)",
	"squaresSnubCircles": "SQUARES SNUB CIRCLES",
	"areTheySnubbed": "(ya gotta catch 'em *while* snubbing a circle)",

	// Act 2: the killings
	"somethingHappening": "(something's about to happen... keep watching)",
	"catchTheBody": "(ya gotta catch the *scene* of the crime)",
	"chooseHeadline": "PICK A HEADLINE",
	"bossOverride": "THE NETWORK: \"our ratings are dropping.\"",
	"murderPlain": "MAN KILLED ON STREET",
	"murderRace_circle": "A CIRCLE WAS KILLED BY A SQUARE",
	"murderRace_square": "A SQUARE WAS KILLED BY A CIRCLE",
	"mourning": "(locals leave flowers. ratings: falling.)",
	"memorial": "a memorial... and... flowers",
	"politician_circle": "\"I STAND WITH CIRCLES!\"",
	"politician_square": "\"I STAND WITH SQUARES!\"",
	"politicianIdle": "a politician, smiling",
	"sign_circle": "STOP\nCIRCLE\nHATE",
	"sign_square": "SQUARE\nLIVES\nMATTER",
	"marchCircles": "CIRCLES MARCH: STOP CIRCLE HATE",
	"marchSquares": "SQUARES MARCH: SQUARE LIVES MATTER",
	"soberShapes": "why are they still hanging out together?",
	"silenceComplicity": "WHY AREN'T YOU JOINING?",
	"reluctantJoins": "ANOTHER LOCAL JOINS THE CAUSE",

	// Act 2: escalation
	"everyoneHates": "EVERYONE HATES EVERYONE!!1!",
	"almostEveryoneHates": "ALMOST EVERYONE HATES EVERYONE...",
	"squaresHateCircles": "PROOF: SQUARES HATE CIRCLES",
	"circlesHateSquares": "PROOF: CIRCLES HATE SQUARES",
	"areTheyYelling": "(ya gotta catch 'em *yelling* at others)",
	"nerdsNow": "what are these nerds doing now",
	"schockedPeep": "why's this peep shocked?",
	"whatever": "whatever",

	// Act 3
	"ellipsis": ". . .",
	"coolNoMore": "hats ain't cool no more, haven't you heard?",
	"beScared": "BE SCARED. BE ANGRY.",

	// MANIFESTO
	"manifesto": [
		"same story. leave out their shape, or name it.",
		"we never lie. we just choose.",
		"someone always wins when you hate each other.",
		"WHO SHOULD YOU HATE? WE'LL TELL YOU."
	],

	// Preload screen
	"playingTime": "playing time: 6 minutes",
	"warning": "warning: the following program\ncontains scenes of violence,\nkilling & mass murder.\nviewer discretion is advised.",

	"pointAndClick": "POINT & CLICK",
	"scrollToZoom": "(scroll to zoom)",
	"chyronNothing": "WOWWEE, IT'S *NOTHING*",

	// Credits
	"createdBy": "original game by",
	"NickyCase": "Nicky Case",
	"manyThanks": "many thanks to Nicky's playtesters:",
	"patreonSupporters": "and to Nicky's patreon supporters:",
	"lastButNotLeast": "remix by Chen Manxi. and last but not least,",
	"thankYouForPlaying": "thank YOU for playing!",

	"playButton": "PLAY",
	"otherWorkButton": "see my other work",
	"buyCoffeeButton": "buy me a coffee",
	"replayButton": "replay this mess",
	"logoWBWWB": "SHARE THE PAIN:",
	"endOfPrototype": "END OF PROTOTYPE",
	"toBeContinued": "(to be continued!)",

	"WBWWB": "We become what we're told.",
	"WSOTATOTSU": "We shape our tools and then our tools shape us.",
	"MarshallMcLuhan": "Marshall McLuhan",
	"misatrributed": "(misattributed)"
};

var textStrings_ZH = {

	// 第一幕
	"niceHat": "哇，好帽子",
	"outtaHere": "行吧，快走开",
	"getARoom": "恶心，去开房吧",
	"notCoolAnymore": "算了，帽子不酷了",
	"tvOnTv": "电视……上的电视！",
	"cricky": "小蟋蟀 <3",
	"tooManyCrickets": "好吧，蟋蟀太多了",
	"normalPeep": "就是个普通人",
	"normalPeeps": "就是些普通人",
	"wowNothing": "哇哦，什么都没有",
	"friendsPlaying": "三种形状和睦相处。真无聊。",

	// 第二幕：吵架（只会让人不安）
	"crazySquareAttacks": "小方冲小圆大吼",
	"justMissed": "哎呀，差一点就拍到了",
	"somethingInteresting": "（你得拍到他们在做些*有意思*的事……）",
	"whoIsScreaming": "（你得拍到是谁在冲他们大吼）",
	"circleFearsSquares": "小圆对小方感到不安",
	"whoScaresThem": "（你还得拍到*是谁*吓到了他们）",
	"areTheyScared": "（你得拍到他们*正在*被小方吓到）",
	"squaresSnubCircles": "小方冷落小圆",
	"areTheySnubbed": "（你得拍到他们*正在*冷落小圆）",

	// 第二幕：命案
	"somethingHappening": "（有事要发生了……盯紧点）",
	"catchTheBody": "（你得拍到*案发现场*）",
	"chooseHeadline": "选一个标题",
	"bossOverride": "电视台：\"我们收视率下降了。\"",
	"murderPlain": "一名男子街头遇害",
	"murderRace_circle": "一名小圆被小方杀害",
	"murderRace_square": "一名小方被小圆杀害",
	"mourning": "（居民献花悼念。收视率：下跌中。）",
	"memorial": "一处悼念现场……以及……花",
	"politician_circle": "\"我支持小圆！\"",
	"politician_square": "\"我支持小方！\"",
	"politicianIdle": "一位微笑的政客",
	"sign_circle": "STOP\nCIRCLE\nHATE",
	"sign_square": "SQUARE\nLIVES\nMATTER",
	"marchCircles": "小圆上街：STOP CIRCLE HATE",
	"marchSquares": "小方上街：SQUARE LIVES MATTER",
	"soberShapes": "他们怎么还混在一起？",
	"silenceComplicity": "为什么你们不加入？",
	"reluctantJoins": "又一位居民加入了游行",

	// 第二幕：升级
	"everyoneHates": "所有人都恨所有人！！1！",
	"almostEveryoneHates": "几乎所有人都恨所有人……",
	"squaresHateCircles": "铁证：小方仇恨小圆",
	"circlesHateSquares": "铁证：小圆仇恨小方",
	"areTheyYelling": "（你得拍到他们*正在*冲别人大吼）",
	"nerdsNow": "这些书呆子又在搞什么",
	"schockedPeep": "这人怎么吓成这样？",
	"whatever": "随便吧",

	// 第三幕
	"ellipsis": "。。。",
	"coolNoMore": "帽子早就不酷了，你没听说吗？",
	"beScared": "害怕吧。愤怒吧。",

	// 结尾独白
	"manifesto": [
		"同一件事，删掉身份还是写出身份。",
		"我们从不说谎，我们只是挑选。",
		"你们互相仇恨的时候，总有人在赢。",
		"该恨谁？我们来告诉你。"
	],

	// 加载画面
	"playingTime": "游戏时长：6 分钟",
	"warning": "警告：以下节目\n包含暴力、杀人\n及大规模屠杀场景。\n请观众谨慎观看。",

	"pointAndClick": "指哪拍哪\n滚轮缩放镜头",
	"chyronNothing": "哇哦，*什么都没有*",

	// 制作人员
	"createdBy": "原作",
	"NickyCase": "Nicky Case",
	"manyThanks": "感谢原作的测试玩家：",
	"patreonSupporters": "以及原作的 Patreon 支持者：",
	"lastButNotLeast": "改编：Chen Manxi。最后，",
	"thankYouForPlaying": "感谢*你*的游玩！",

	"playButton": "开始",
	"otherWorkButton": "看看我的其他作品",
	"buyCoffeeButton": "请我喝杯咖啡",
	"replayButton": "再玩一遍",
	"logoWBWWB": "分享这份痛苦：",
	"endOfPrototype": "原型结束",
	"toBeContinued": "（未完待续！）",

	"WBWWB": "我们成为被告知的样子。",
	"WSOTATOTSU": "我们塑造了工具，然后工具塑造了我们。",
	"MarshallMcLuhan": "马歇尔·麦克卢汉",
	"misatrributed": "（误传）"
};

// Pick a language: ?lang=en / ?lang=zh in the URL, else the last choice made
// with the switch on the title screen, else English.
var GAME_LANG = (function(){
	var m = /[?&]lang=([a-zA-Z_-]+)/.exec(window.location.search);
	var lang = m ? m[1] : null;
	if(!lang){
		try{ lang = window.localStorage.getItem("wbwwt_lang"); }catch(e){}
	}
	lang = (lang||"en").toLowerCase();
	return (lang.indexOf("zh")==0) ? "zh" : "en";
})();

// The EN / 中文 switch (shown on the title screen only)
function setGameLang(lang){
	try{ window.localStorage.setItem("wbwwt_lang", lang); }catch(e){}
	var url = window.location.href.replace(/([?&])lang=[^&]*&?/, "$1").replace(/[?&]$/, "");
	url += (url.indexOf("?")>=0 ? "&" : "?") + "lang=" + lang;
	window.location.href = url;
}
function showLangSwitch(show){
	var el = document.getElementById("lang_switch");
	if(!el) return;
	el.style.display = show ? "block" : "none";
	var en = document.getElementById("lang_en"), zh = document.getElementById("lang_zh");
	if(en) en.className = (GAME_LANG=="en") ? "on" : "";
	if(zh) zh.className = (GAME_LANG=="zh") ? "on" : "";
}
var textStrings = (GAME_LANG=="zh") ? textStrings_ZH : textStrings_EN;
