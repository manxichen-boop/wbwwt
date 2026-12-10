/**************************************

REMIX PEEPS:
- FriendPeep: three shapes playing together (they stay friends)
- KillerPeep: hunts one peep of another shape, then runs away
- PoliticianPeep: a triangle in a hat, always at the front of a march
- Memorial: flowers left where someone was killed
- addSign(): a protest sign held above a peep's head

**************************************/

///////////////////////////////////////
// SIGN ///////////////////////////////
///////////////////////////////////////

function addSign(peep, text){

	var sign = new PIXI.Container();

	// Stick
	var stick = new PIXI.Graphics();
	stick.lineStyle(3, 0x666666, 1);
	stick.moveTo(18, -40);
	stick.lineTo(18, -88);
	sign.addChild(stick);

	// Board
	var label = new PIXI.Text(text, {font:"bold 30px Poppins", fill:"#CC2222", align:"center"});
	label.scale.x = label.scale.y = 0.4;
	label.anchor.x = 0.5;
	label.anchor.y = 0.5;
	var w = label.width + 12;
	var h = label.height + 8;
	var board = new PIXI.Graphics();
	board.lineStyle(2.5, 0x666666, 1);
	board.beginFill(0xFFFFFF);
	board.drawRect(18-w/2, -88-h, w, h);
	board.endFill();
	sign.addChild(board);
	label.x = 18;
	label.y = -88-h/2;
	sign.addChild(label);

	peep.graphics.addChild(sign);
	peep.sign = sign;
	peep.signText = text;

	// Keep the text readable when the peep flips around
	var _oldUpdate = peep.callbacks.update;
	peep.callbacks.update = function(self){
		if(_oldUpdate) _oldUpdate(self);
		sign.scale.x = (peep.flip<0) ? -1 : 1;
		sign.x = 0;
	};

	return sign;

}

///////////////////////////////////////
// FRIENDS ////////////////////////////
///////////////////////////////////////

function FriendPeep(scene){

	var self = this;
	NormalPeep.apply(self, [scene]);
	self._CLASS_ = "FriendPeep";
	self.faceMC.gotoAndStop(6); // ^_^

	self.group = null;
	self.phase = 0;

	self.callbacks.update = function(){
		var g = self.group;
		if(!g || self.shocked) return;
		var t = g.t + self.phase;
		var tx = g.x + Math.cos(t)*45;
		var ty = g.y + Math.sin(t)*22;
		var dx = tx-self.x, dy = ty-self.y;
		self.direction = Math.atan2(dy,dx);
		self.speed = Math.min(2.5, Math.sqrt(dx*dx+dy*dy)*0.08);
		if(!self.shocked && self.faceMC.currentFrame==0) self.faceMC.gotoAndStop(6);
	};
	self.callbacks.startWalking = function(){
		self.speed = 1;
	};

}

// A little group of friends that wanders around together
function FriendGroup(scene, types, x, y){

	var self = this;
	self._CLASS_ = "FriendGroup";
	self.x = x;
	self.y = y;
	self.t = 0;
	self.dir = Math.random()*Math.TAU;
	self.members = [];

	types.forEach(function(type, i){
		var f = new FriendPeep(scene);
		f.setType(type);
		f.group = self;
		f.phase = i*Math.TAU/types.length;
		f.x = x + Math.cos(f.phase)*45;
		f.y = y + Math.sin(f.phase)*22;
		scene.world.addPeep(f);
		self.members.push(f);
	});

	// Update via an invisible prop
	self.graphics = new PIXI.Container();
	self.width = 0;
	self.height = 0;
	self.update = function(){
		self.t += 0.03;
		self.dir += (Math.random()-0.5)*0.05;
		self.x += Math.cos(self.dir)*0.4;
		self.y += Math.sin(self.dir)*0.4;
		if(self.x<150 && Math.cos(self.dir)<0) self.dir = Math.PI-self.dir;
		if(self.x>810 && Math.cos(self.dir)>0) self.dir = Math.PI-self.dir;
		if(self.y<150 && Math.sin(self.dir)<0) self.dir = -self.dir;
		if(self.y>470 && Math.sin(self.dir)>0) self.dir = -self.dir;
	};
	scene.world.addProp(self);

}

///////////////////////////////////////
// KILLER /////////////////////////////
///////////////////////////////////////

function KillerPeep(scene, type, victim, onKill){

	var self = this;
	Peep.apply(self, [scene]);
	self._CLASS_ = "KillerPeep";
	self.type = type;
	self.victim = victim;
	self.hasKilled = false;
	self.loop = false;

	self.bodyMC = self.addMovieClip("body");
	self.bodyMC.gotoAndStop(shapeFrame(type));
	self.faceMC = self.addMovieClip("face_murder");
	self.faceMC.gotoAndStop(9);
	self.weaponMC = self.addMovieClip("weapon_bat");
	self.weaponMC.gotoAndStop(0);

	// Come in from the side
	self.x = (victim.x<Game.width/2) ? -40 : Game.width+40;
	self.y = victim.y;

	var ticks = 0;
	self.callbacks.update = function(){

		ticks++;

		// Face: crazy loop
		if(ticks%4==0){
			var f = self.faceMC.currentFrame;
			self.faceMC.gotoAndStop((f<13) ? f+1 : 9);
			var w = self.weaponMC.currentFrame;
			if(!self.hasKilled){
				if(w<4) self.weaponMC.gotoAndStop(w+1);
			}else if(w>=6 && w<15){
				self.weaponMC.gotoAndStop(w+1);
			}
		}

		if(!self.hasKilled){

			// Victim gone some other way? Just leave.
			if(scene.world.peeps.indexOf(self.victim)<0){
				self.hasKilled = true;
				self.direction = (self.x<Game.width/2) ? Math.PI : 0;
				return;
			}

			// Chase
			var dx = self.victim.x-self.x;
			var dy = self.victim.y-self.y;
			self.direction = Math.atan2(dy,dx);
			self.isWalking = true;
			self.speed = 2.6;

			if(dx*dx+(dy*2)*(dy*2) < 45*45){
				self.strike();
			}

		}else{

			// Run away, then disappear
			self.speed = 4;
			if(self.x<-100 || self.x>Game.width+100 || self.y<-100 || self.y>Game.height+150){
				self.kill();
			}

		}

	};
	self.callbacks.startWalking = function(){
		self.speed = 2.6;
	};

	self.strike = function(){

		var v = self.victim;
		self.hasKilled = true;
		self.weaponMC.gotoAndStop(6);
		self.bounce = 1.6;
		self.flip = (v.x>self.x) ? 1 : -1;

		var sound = Game.sounds.impact;
		sound.volume(0.4);
		sound.play();
		scene.shaker.shake(25);

		// The body
		var flip = (self.x<v.x) ? -1 : 1;
		var body = new DeadBody(scene);
		body.init({
			direction: -Math.TAU/4 - flip*0.6,
			velocity: 2.5,
			x: v.x,
			y: v.y,
			flip: flip,
			frame: corpseFrame(v.type)
		});
		body.victimType = v.type;
		body.width = 110;
		body.height = 60;
		// keep the body on screen, so it can be photographed
		var _bodyUpdate = body.update;
		body.update = function(){
			_bodyUpdate();
			if(body.x<120){ body.x=120; body.vx=0; }
			if(body.x>840){ body.x=840; body.vx=0; }
		};
		body.isFresh = true;
		scene.world.addProp(body);

		for(var i=0;i<8;i++){
			var gore = new Gore(scene);
			gore.init({
				direction: -Math.TAU/4 - flip*Math.random()*0.5,
				velocity: 4+Math.random()*5,
				x: v.x,
				y: v.y,
				z: (Math.random()*-30)
			});
			scene.world.addProp(gore);
		}

		// Everyone nearby is shocked
		self.touchingPeeps(200, function(p){
			return p._CLASS_=="NormalPeep" && p!=v;
		}).forEach(function(p){
			if(!p.shocked && !p.isWatching) p.beShocked();
		});

		v.kill();

		// Then run away from where we came
		self.direction = (self.x<Game.width/2) ? Math.PI : 0;
		self.setTimeout(function(){
			self.startWalking();
			self.speed = 4;
			self.direction = (self.x<Game.width/2) ? Math.PI : 0;
		}, _s(0.8));
		self.stopWalking(true);

		if(onKill) onKill(body);

	};

}

///////////////////////////////////////
// MEMORIAL ///////////////////////////
///////////////////////////////////////

function Memorial(scene, x, y){

	var self = this;
	self._CLASS_ = "Memorial";
	self.x = x;
	self.y = y+12;
	self.width = 70;
	self.height = 30;

	var g = new PIXI.Graphics();
	self.graphics = g;
	var colors = [0xFF6688, 0xFFDD55, 0xFFFFFF, 0xFF8844, 0xBB88FF];
	for(var i=0;i<9;i++){
		var fx = (Math.random()-0.5)*60;
		var fy = (Math.random()-0.5)*14;
		g.lineStyle(2, 0x449944, 1);
		g.moveTo(fx, fy);
		g.lineTo(fx+(Math.random()-0.5)*6, fy-10);
		g.lineStyle(1.5, 0x666666, 1);
		g.beginFill(colors[i%colors.length]);
		g.drawCircle(fx, fy-12, 4);
		g.endFill();
	}

	self.update = function(){
		g.x = self.x;
		g.y = self.y;
	};
	self.update();

}

///////////////////////////////////////
// POLITICIAN /////////////////////////
///////////////////////////////////////

function PoliticianPeep(scene){

	var self = this;
	NormalPeep.apply(self, [scene]);
	self._CLASS_ = "PoliticianPeep";
	self.setType("triangle");
	self.hatMC.gotoAndStop(15); // hat on
	self.faceMC.gotoAndStop(6); // ^_^

	self.side = null; // which shape he's "standing with" right now
	self.x = Game.width+50;
	self.y = 120 + Math.random()*300;

	var waveTimer = 0;
	self.callbacks.update = function(){

		// Find the marchers on the side he stands with
		var marchers = [];
		if(self.side){
			marchers = scene.world.peeps.filter(function(p){
				return p.sign && p.type==self.side;
			});
		}

		if(marchers.length>0){
			// Go to the front of the march
			var cx=0, cy=0;
			marchers.forEach(function(p){ cx+=p.x; cy+=p.y; });
			cx/=marchers.length; cy/=marchers.length;
			var lead = marchers[0];
			var tx = cx + Math.cos(lead.direction)*70;
			var ty = cy + Math.sin(lead.direction)*35;
			var dx = tx-self.x, dy = ty-self.y;
			var dist = Math.sqrt(dx*dx+dy*dy);
			self.direction = Math.atan2(dy,dx);
			self.speed = Math.min(3, dist*0.05);
			self.isWalking = dist>8;
		}else{
			// Otherwise just stroll near the TV, smiling
			self.stayWithinRect({l:150, r:810, t:120, b:470}, 0.1);
			self.speed = 1;
		}

		// Wave & bounce
		waveTimer++;
		if(waveTimer%40==0) self.bounce = 1.25;
		self.faceMC.gotoAndStop(6);
		self.hatMC.gotoAndStop(15);

	};
	self.callbacks.startWalking = function(){
		self.speed = 1;
	};

	self.standWith = function(type){
		self.side = type;
		self.bounce = 1.6;
	};

}
