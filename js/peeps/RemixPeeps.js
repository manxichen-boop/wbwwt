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

	// Placard text: one word per line
	var label = new PIXI.Text(text, {font:"bold 34px Poppins", fill:"#CC2222", align:"center", lineHeight:34});
	label.scale.x = label.scale.y = 0.36;
	label.anchor.x = 0.5;
	label.anchor.y = 0.5;
	var w = label.width + 10;
	var h = label.height + 8;
	var top = -78-h;

	// Stick
	var stick = new PIXI.Graphics();
	stick.lineStyle(3, 0x8B6B4A, 1);
	stick.moveTo(16, -40);
	stick.lineTo(16, top+h/2);
	sign.addChild(stick);

	// Board
	var board = new PIXI.Graphics();
	board.lineStyle(2.5, 0x666666, 1);
	board.beginFill(0xFFFFFF);
	board.drawRect(16-w/2, top, w, h);
	board.endFill();
	sign.addChild(board);
	label.x = 16;
	label.y = top+h/2;
	sign.addChild(label);

	peep.graphics.addChild(sign);
	peep.sign = sign;
	peep.signText = text;

	// Keep the text readable when the peep flips around
	var _oldUpdate = peep.callbacks.update;
	peep.callbacks.update = function(self){
		if(_oldUpdate) _oldUpdate(self);
		sign.scale.x = (peep.flip<0) ? -1 : 1;
	};

	return sign;

}

///////////////////////////////////////
// MARCH //////////////////////////////
///////////////////////////////////////

// A march: one shape only, walking slowly together in rows behind a point.
function MarchGroup(scene, type, x, y){

	var self = this;
	self._CLASS_ = "MarchGroup";
	self.type = type;
	self.x = x;
	self.y = y;
	self.dir = (type=="circle") ? -Math.PI/2 : -Math.PI/2; // march "up" the screen, rows behind
	self.members = [];
	self.graphics = new PIXI.Container();
	self.width = 0;
	self.height = 0;

	scene.marchGroups = scene.marchGroups || [];
	scene.marchGroups.push(self);

	// The march walks in a straight line, slowly, back and forth along its side of town.
	// It faces the middle of town the whole time (so the rows never get shuffled).
	self.face = (type=="circle") ? 1 : -1;
	self.minX = (type=="circle") ? 170 : 680;
	self.maxX = (type=="circle") ? 300 : 810;
	self.walkDir = self.face;
	self.pause = 0;
	self.dir = (self.face>0) ? 0 : Math.PI;

	self.update = function(){

		if(self.pause>0){
			self.pause--;
		}else{
			self.x += self.walkDir*0.35;
			if(self.x>self.maxX){ self.x=self.maxX; self.walkDir=-1; self.pause=_s(2); }
			if(self.x<self.minX){ self.x=self.minX; self.walkDir=1; self.pause=_s(2); }
		}

		// Chanting: now and then, someone at the back shouts a slogan.
		// Just the animation (no sound): it's propaganda, not an attack. Nobody gets hurt or scared.
		self.chantTimer = (self.chantTimer||0)+1;
		if(self.chantTimer>_s(4.5) && self.members.length>3){
			self.chantTimer = 0;
			var back = self.members.slice(3).filter(function(m){ return !m.isShouting; });
			if(back.length>0){
				var m = back[Math.floor(Math.random()*back.length)];
				if(m.chant) m.chant(self.walkDir>0);
			}
		}

		// forget members that are gone
		self.members = self.members.filter(function(m){
			return scene.world.peeps.indexOf(m)>=0 && m.march==self;
		});
	};

	// Where should member #i stand? Rows of 3, behind the front (front faces the middle of town).
	// The 3 sign-holders are the front line (nearest the camera), side by side;
	// the shouters crowd in behind them.
	self.slot = function(i){
		var row = Math.floor(i/3);
		var col = (i%3)-1;
		return {
			x: self.x + col*46 + (row%2)*20,
			y: self.y - row*26
		};
	};

	self.join = function(peep, signText){
		// Only the first three hold signs. The rest shout along.
		// (signs come out once they're done watching TV, not while the TV fills the screen)
		peep.wantsSign = (self.members.length<3) ? signText : null;
		peep.march = self;
		peep.goThroughSpots = true;
		self.members.push(peep);
		var _update = peep.callbacks.update;
		peep.callbacks.update = function(p){
			if(_update) _update(p);
			if(peep.march!=self || peep.isShouting || peep.isWatching) return;
			if(peep.wantsSign && !peep.sign){
				addSign(peep, peep.wantsSign);
				peep.bounce = 1.4;
			}
			var i = self.members.indexOf(peep);
			if(i<0) return;
			var t = self.slot(i);
			var dx = t.x-peep.x, dy = t.y-peep.y;
			var dist = Math.sqrt(dx*dx+dy*dy);
			if(dist<3){
				// in step with the march: no turning around on the spot
				peep.direction = (self.walkDir>0) ? 0 : Math.PI;
				peep.speed = (self.pause>0) ? 0 : 0.35;
			}else{
				peep.direction = Math.atan2(dy,dx);
				peep.speed = Math.min(1.1, dist*0.06); // slower than normal
			}
			// face the way the march is walking (walkAnim flips by velocity, so override the drawn scale too)
			peep.flip = self.walkDir;
			peep.graphics.scale.x = peep.bounce*self.walkDir;
			if(peep.sign) peep.sign.scale.x = self.walkDir;
		};
	};

	scene.world.addProp(self);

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

	// Being yelled at by "your own side"
	self.pressure = 0;
	var _beShocked = self.beShocked;
	self.beShocked = function(other){
		_beShocked(other);
		self.faceMC.gotoAndStop(3);
		// only "your own side" calling you a traitor counts as pressure
		if(!other || other.type!=self.type) return;
		self.pressure++;
		// After two rounds of yelling, they give in: leave the friends, take a sign, join the march.
		if(self.pressure>=2 && !self.leaving){
			self.leaving = true;
			self.setTimeout(function(){ _giveIn(self); }, _s(1.5));
		}
	};

	self.callbacks.update = function(){
		var g = self.group;
		if(!g || self.shocked) return;
		if(g.broken){
			// the game's over for them: they just stand there
			self.speed = 0;
			self.isWalking = false;
			self.faceMC.gotoAndStop(7);
			return;
		}
		// Ring-around-the-rosie: spinning in a circle together, hopping
		var t = g.t + self.phase;
		var tx = g.x + Math.cos(t)*55;
		var ty = g.y + Math.sin(t)*26;
		var dx = tx-self.x, dy = ty-self.y;
		self.direction = Math.atan2(dy,dx);
		self.speed = Math.min(3.5, Math.sqrt(dx*dx+dy*dy)*0.15);
		self.flip = (Math.sin(t)>0) ? 1 : -1; // face along the circle
		if(Math.floor(g.t*10)%12==Math.floor(self.phase*2)%12) self.bounce = 1.3; // hop!
		if(!self.shocked && self.faceMC.currentFrame==0) self.faceMC.gotoAndStop(6);
	};
	self.callbacks.startWalking = function(){
		self.speed = 1;
	};

}

// A friend gives in to the pressure: sadly joins the march of their shape, with a sign
function _giveIn(friend){
	var scene = friend.scene;
	var world = scene.world;
	if(world.peeps.indexOf(friend)<0) return;
	var march = (scene.marchGroups||[]).filter(function(g){ return g.type==friend.type; })[0];
	if(!march) return;
	if(friend.group) friend.group.broken = true;

	var r = new NormalPeep(scene);
	r._CLASS_ = "ReluctantPeep";
	r.setType(friend.type);
	r.isReluctant = true;
	world.replacePeep(friend, r);
	var _u = r.callbacks.update;
	r.callbacks.update = function(p){
		if(_u) _u(p);
		r.faceMC.gotoAndStop(7); // sad, not angry
	};
	march.join(r, textStrings["sign_"+friend.type]);
	r.wantsSign = textStrings["sign_"+friend.type]; // they get handed a sign too
}

// A little group of friends that wanders around together
function FriendGroup(scene, types, x, y){

	var self = this;
	self._CLASS_ = "FriendGroup";
	self.x = x;
	self.y = y;
	self.homeX = x;
	self.homeY = y;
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
	// Little music notes float up while they play
	var notes = [];
	self.update = function(){
		if(Math.floor(self.t*20)%30==0 && notes.length<4){
			var n = new PIXI.Text(Math.random()<0.5 ? "♪" : "♫", {font:"bold 28px Poppins", fill:"#555555"});
			n.anchor.x = n.anchor.y = 0.5;
			n.x = self.x + (Math.random()-0.5)*80;
			n.y = self.y - 70;
			n.alpha = 1;
			self.graphics.addChild(n);
			notes.push(n);
		}
		notes = notes.filter(function(n){
			n.y -= 0.6;
			n.alpha -= 0.012;
			if(n.alpha<=0){ self.graphics.removeChild(n); return false; }
			return true;
		});
		self.t += 0.05;
		// Stay in their own little corner
		self.dir += (Math.random()-0.5)*0.05;
		self.x += Math.cos(self.dir)*0.2;
		self.y += Math.sin(self.dir)*0.2;
		if(self.x<self.homeX-35 && Math.cos(self.dir)<0) self.dir = Math.PI-self.dir;
		if(self.x>self.homeX+35 && Math.cos(self.dir)>0) self.dir = Math.PI-self.dir;
		if(self.y<self.homeY-15 && Math.sin(self.dir)<0) self.dir = -self.dir;
		if(self.y>self.homeY+15 && Math.sin(self.dir)>0) self.dir = -self.dir;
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
			if(body.y<140) body.y=140;
			if(body.y>480) body.y=480;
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

function PoliticianPeep(scene, assignedSide){

	var self = this;
	NormalPeep.apply(self, [scene]);
	self._CLASS_ = "PoliticianPeep";
	self.setType("triangle");
	self.hatMC.gotoAndStop(15); // hat on
	self.faceMC.gotoAndStop(6); // ^_^
	self.loop = false;

	// The hat sits on the triangle's tip: raise it & draw it on top
	self.hatMC.y -= 14;
	self.graphics.addChild(self.hatMC);

	// Each politician "stands with" one shape (there are two of them, looking exactly alike)
	self.side = assignedSide || null;
	self.assignedSide = assignedSide || null;
	self.x = (assignedSide=="circle") ? -40 : Game.width+40;
	self.y = 430;

	var waveTimer = 0;
	var switchTimer = 0;
	self.callbacks.update = function(){

		var groups = (scene.marchGroups||[]).filter(function(g){
			return g.members.length>0 && (!self.assignedSide || g.type==self.assignedSide);
		});

		// With two marches, he runs back and forth between them
		if(groups.length>0){
			switchTimer++;
			var current = groups.filter(function(g){ return g.type==self.side; })[0];
			if(!current || (groups.length>1 && switchTimer>_s(9))){
				switchTimer = 0;
				var others = groups.filter(function(g){ return g!=current; });
				current = others[0] || groups[0];
				self.side = current.type;
				self.bounce = 1.5;
			}
			// At the very front of the march, walking the same way it walks
			var tx = current.x + current.walkDir*105;
			var ty = current.y + 8;
			var dx = tx-self.x, dy = ty-self.y;
			var dist = Math.sqrt(dx*dx+dy*dy);
			self.isWalking = true;
			if(dist>6){
				self.direction = Math.atan2(dy,dx);
				self.speed = (dist>40) ? 3 : Math.min(1.2, dist*0.08);
			}else{
				self.direction = (current.walkDir>0) ? 0 : Math.PI;
				self.speed = (current.pause>0) ? 0 : 0.35;
				self.flip = current.walkDir;
				self.graphics.scale.x = self.bounce*current.walkDir;
			}
		}else{
			// Otherwise just stroll near the TV, smiling
			self.isWalking = true;
			var homeX = (self.assignedSide=="circle") ? Game.width/2-170 : Game.width/2+170;
			var dx = homeX-self.x, dy = (Game.height-100)-self.y;
			var dist = Math.sqrt(dx*dx+dy*dy);
			if(dist>60){
				self.direction = Math.atan2(dy,dx);
				self.speed = 2;
			}else{
				self.direction += (Math.random()-0.5)*0.3;
				self.speed = 0.6;
			}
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


// Fade a prop out, then take it out of the world
function fadeOutProp(scene, prop, seconds, isBG){
	if(prop.fading) return;
	prop.fading = true;
	Tween_get(prop.graphics).to({alpha:0}, _s(seconds||1.5)).call(function(){
		var world = scene.world;
		var list = isBG ? world.bg : world.props;
		var i = list.indexOf(prop);
		if(i>=0) list.splice(i,1);
		if(prop.graphics.parent) prop.graphics.parent.removeChild(prop.graphics);
	});
}
