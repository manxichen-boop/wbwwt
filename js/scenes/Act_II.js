/*****************************

ACT II: THE ESCALATION
1. Weird square screams at others (people only get uneasy)
2. Circle becomes fearful (still only uneasy)
3. A square kills a circle. YOU pick the headline:
   without their shapes -> mourning & flowers
   with their shapes -> march: STOP CIRCLE HATE
   (refuse too often, and the network overrides you)
4. A circle kills a square. Same choice -> SQUARE LIVES MATTER
5. The politician stands at the front of BOTH marches
6. Angry escalates... until...

******************************/

function Stage_Screamer(self){

    // The crazy one
    var crazy = new CrazyPeep(self);
    self.world.addPeep(crazy);

    // Director
    self.director.callbacks = {
        takePhoto: function(d){

            // IMPORTANCE:
            // 1. Screamer Dude
            // 2. Lovers
            // 3. Hats
            // 4. Shocked Peeps
            // 5. Everything else.
            d.tryChyron(function(d){
                var p = d.photoData;
                var caught = d.caught({
                    shocked: {_CLASS_:"NormalPeep", shocked:true},
                    crazy: {_CLASS_:"CrazyPeep"}
                });
                if(caught.crazy){
                    if(crazy.isScreaming()){
                        p.HIJACK = true;
                        p.audienceCircles = 1;
                        p.audienceSquares = 0;
                        p.caughtCrazy = caught.crazy;
                        d.chyron = textStrings["crazySquareAttacks"];
                    }else{
                        if(caught.shocked) d.chyron = textStrings["justMissed"];
                        else d.chyron = textStrings["somethingInteresting"];
                    }
                    return true;
                }
                return false;
            })
            .otherwise(_chyFriends)
            .otherwise(_chyHats)
            .otherwise(function(d){
                var p = d.photoData;
                var caught = d.caught({
                    shocked: {_CLASS_:"NormalPeep", shocked:true}
                });
                if(caught.shocked) d.chyron = textStrings["whoIsScreaming"];
                return caught.shocked;
            })
            .otherwise(_chyPeeps);
        
        },
        movePhoto: function(d){
            d.audience_movePhoto();
        },
        cutToTV: function(d){

            // Importance:
            // 1. Crazy
            // 2. Lovers
            // 3. Hats
            // 4. Everything Else
            d.tryCut2TV(function(d){
                var p = d.photoData;
                if(p.caughtCrazy){
                    self.world.addBalancedPeeps(1); // Add with moar!
                    d.audience_cutToTV(); // Show audience watching!
                    p.caughtCrazy.kill(); // Get rid of crazy
                    self.world.replaceWatcher("circle", new NervousPeep(self)); // Replace with nervous
                    Stage_Nervous(self); // Next stage
                    return true;
                }
                return false;
            })
            .otherwise(_cutHats)
            .otherwise(_cutPeeps);
            
        }
    };

}

function Stage_Nervous(self, HACK){

    // HACK - The nervous one
    if(HACK){
        var nervous = new NervousPeep(self);
        self.world.addPeep(nervous);
        nervous.HACK_JUMPSTART();
    }

    // Director
    self.director.callbacks = {
        takePhoto: function(d){

            // IMPORTANCE:
            // 1. Nervous
            // 2. Hats
            // 3. Everything else.
            d.tryChyron(function(d){
                var p = d.photoData;
                var caught = d.caught({
                    confused: {_CLASS_:"NormalPeep", confused:true},
                    nervous: {_CLASS_:"NervousPeep"}
                });
                if(caught.nervous){
                    if(caught.nervous.isScared()){
                        if(caught.confused){
                            p.HIJACK = true;
                            p.audienceCircles = 0;
                            p.audienceSquares = 1;
                            p.caughtNervous = caught.nervous;
                            d.chyron = textStrings["circleFearsSquares"];
                        }else{
                            d.chyron = textStrings["whoScaresThem"];
                        }
                    }else{
                        d.chyron = textStrings["somethingInteresting"];
                        // d.chyron = textStrings["areTheyScared"];
                    }
                    return true;
                }
                return false;
            })
            .otherwise(_chyHats)
            .otherwise(_chyPeeps);
        
        },
        movePhoto: function(d){
            d.audience_movePhoto();
        },
        cutToTV: function(d){

            // IMPORTANCE:
            // 1. Nervous
            // 2. Hats
            // 3. Everything else.

            d.tryCut2TV(function(d){
                var p = d.photoData;
                if(p.caughtNervous){
                    self.world.addBalancedPeeps(1); // Add with moar!
                    d.audience_cutToTV(); // Show audience watching!
                    p.caughtNervous.kill(); // Get rid of nervous
                    Stage_Killings(self); // Next stage: the killings
                    return true;
                }
                return false;
            })
            .otherwise(_cutHats)
            .otherwise(_cutPeeps);

        }
    };

}

function Stage_Snobby(self, HACK){

    // HACK - The snobby one
    if(HACK){
        var snobby = new SnobbyPeep(self);
        self.world.addPeep(snobby);
        snobby.HACK_JUMPSTART();
    }

    // Director
    self.director.callbacks = {
        takePhoto: function(d){

            // Importance:
            // 1. Snobby
            // 2. Hats
            // 3. Everything else
            
            d.tryChyron(function(d){
                var p = d.photoData;
                var caught = d.caught({
                    offended: {_CLASS_:"NormalPeep", offended:true},
                    snobby: {_CLASS_:"SnobbyPeep"}
                });
                if(caught.snobby){
                    if(caught.snobby.isSmug){
                        p.HIJACK = true;
                        p.audienceCircles = 1;
                        p.audienceSquares = 0;
                        p.caughtSnobby = caught.snobby;
                        d.chyron = textStrings["squaresSnubCircles"];
                    }else{
                        //d.chyron = textStrings["areTheySnubbed"];
                        d.chyron = textStrings["somethingInteresting"];
                    }
                    return true;
                }
                return false;
            })
            .otherwise(_chyHats)
            .otherwise(_chyPeeps);            

        },
        movePhoto: function(d){
            d.audience_movePhoto();
        },
        cutToTV: function(d){

            // Importance:
            // 1. Snobby
            // 2. Hats
            // 3. Everything else

            d.tryCut2TV(function(d){
                var p = d.photoData;
                if(p.caughtSnobby){
                    
                    // self.world.addBalancedPeeps(1); // Add with moar!

                    // Get rid of all hats
                    self.world.peeps.slice(0).filter(function(peep){
                        return peep.wearingHat;
                    }).forEach(function(hatPeep){
                        hatPeep.takeOffHat(true);
                    });

                    d.audience_cutToTV(); // Show audience watching!
                    p.caughtSnobby.kill(); // Get rid of snob

                    // Replace with angry
                    var angry = new AngryPeep(self, "circle");
                    self.world.replaceWatcher("circle",angry);

                    Stage_Angry_Escalation(self); // Next stage

                    return true;

                }
                return false;
            })
            .otherwise(_cutHats)
            .otherwise(_cutPeeps);

        }
    };

}

function Stage_Angry_Escalation(self, HACK){

    // HACK - ONE angry one
    if(HACK){
        var angry = new AngryPeep(self, "circle");
        self.world.addPeep(angry);
        angry.HACK_JUMPSTART();
    }

    // HELPING.
    var helping = new HelpingAnim(self);
    self.world.addProp(helping);

    // PROTESTERS!
    var protest = null;
    var _addProtesters = function(){

        // ONCE
        if(protest) return;
        protest = new ProtestAnim(self);

        self.world.addProp(protest);
        
    }

    // Director
    self.director.callbacks = {
        takePhoto: function(d){

            // IMPORTANCE:
            // 1. Helping
            // 2. Protest
            // 3. Angry
            // 4. Weirdo
            // 5. Shocked
            // 6. Everything Else

            d.tryChyron(_chyHelping)
             .otherwise(_chyProtest)
             .otherwise(_chyAngry)
             .otherwise(_chyPolitician)
             .otherwise(_chyWeirdo)
             .otherwise(_chyFriends)
             .otherwise(_chyMemorial)
             .otherwise(_chyShocked)
             .otherwise(_chyPeeps)

        },
        movePhoto: function(d){
            d.audience_movePhoto();
        },
        cutToTV: function(d){

            // IMPORTANCE:
            // 1. Helping
            // 2. Protest
            // 3. Angry
            // 4. Weirdo
            // 5. Shocked
            // 6. Everything Else

            d.tryChyron(_cutPressure)
             .otherwise(_cutHelping)
             .otherwise(_cutProtest)
             .otherwise(_cutAngry)
             .otherwise(_cutWeirdo)
             .otherwise(_cutShocked)
             .otherwise(_cutPeeps)

            // WHAT PERCENT OF PEEPS ARE NOW ANGRY???
            var angryRatio = _angryRatio(d.scene, 0);
            // angryRatio = 0.95; // HACK TO SKIP

            // MORE THAN 66%: BRING IN THE PEACE PROTESTERS
            if(angryRatio>0.5){
                _addProtesters();
            }

            // ONCE (ALMOST) EVERYONE IS ANGRY, IT'S TIME FOR MURDER
            // (and only once the peace-lovers & the happy weirdo are around)
            var weirdo = d.scene.world.peeps.filter(function(peep){ return peep._CLASS_=="HappyWeirdoPeep"; })[0];
            var protesting = self.world.props.filter(function(prop){ return prop._CLASS_=="ProtestAnim"; })[0];
            if(angryRatio==1.00 && weirdo && protesting){ // EXACTLY 1.
                Stage_Evil(self); // Next stage
            }

        }
    };

}


////////////////////////////////////////////////
////////////////////////////////////////////////
///////////// THE FINAL MANIFESTO //////////////
////////////////////////////////////////////////
////////////////////////////////////////////////

var _manifestoIndex = -1;
var _manifesto = textStrings["manifesto"];
function _spoutManifesto(){
    if(_manifestoIndex<_manifesto.length-1){
        _manifestoIndex++;
    }
    return _manifesto[_manifestoIndex];
}




////////////////////////////////////////////
////////////////////////////////////////////
///////////// THE FINAL THANG //////////////
////////////////////////////////////////////
////////////////////////////////////////////

function _chyAngry(d){
    var p = d.photoData;
    var caught = d.caught({
        shocked: {_CLASS_:"NormalPeep", shocked:true},
        angry: {_CLASS_:"AngryPeep", returnAll:true},
        angryCircleShouting: {_CLASS_:"AngryPeep", type:"circle", isShouting:true, returnAll:true},
        angrySquareShouting: {_CLASS_:"AngryPeep", type:"square", isShouting:true, returnAll:true},
    });
    if(caught.angry.length>0){

        if(caught.angryCircleShouting.length+caught.angrySquareShouting.length>0){

            p.audience = 2;
            p.caughtAngry = true;

            // How many angrys? (*AFTER* you add 4 more...)
            var angryRatio = _angryRatio(d.scene, 4);

            if(angryRatio>=1){
                d.chyron = textStrings["everyoneHates"];
            }else if(angryRatio>=0.75){
                d.chyron = textStrings["almostEveryoneHates"];
            }else{

                // Who was caught angry & shouting?
                if(caught.angryCircleShouting.length>0) p.caughtAngryCircle=true;
                if(caught.angrySquareShouting.length>0) p.caughtAngrySquare=true;

                if(caught.angryCircleShouting.length==0){
                    d.chyron = textStrings["squaresHateCircles"]; // must be a square
                }else{
                    d.chyron = textStrings["circlesHateSquares"]; // must be a circle, or both
                }

            }
            
        }else{
            if(caught.shocked){
                d.chyron = textStrings["justMissed"];
            }else{
                // d.chyron = textStrings["areTheyYelling"];
                d.chyron = textStrings["areTheyYelling"];
            }
        }
        return true;
    }
    return false;
}

function _chyHelping(d){
    var p = d.photoData;
    var caught = d.caught({
        helping: {_CLASS_:"HelpingAnim"}
    });
    if(caught.helping){
        if(caught.helping.hasHelped){
            d.chyron = _spoutManifesto();
        }else{
            d.chyron = textStrings["nerdsNow"];
        }
        return true;
    }
    return false;
}

function _chyProtest(d){
    var p = d.photoData;
    var caught = d.caught({
        protest: {_CLASS_:"ProtestAnim"}
    });
    if(caught.protest) d.chyron = _spoutManifesto();
    return caught.protest;
}

function _chyWeirdo(d){
    var p = d.photoData;
    var caught = d.caught({
        happyWeirdo: {_CLASS_:"HappyWeirdoPeep"},
        lovers: {_CLASS_:"LoverPeep"}
    });
    if(caught.happyWeirdo){
        d.chyron = _spoutManifesto();
        return true;
    }
    if(caught.lovers){
        d.chyron = _spoutManifesto();
        return true;
    }
    return false;
}

function _chyShocked(d){
    var p = d.photoData;
    var caught = d.caught({
        shocked: {_CLASS_:"NormalPeep", shocked:true}
    });
    if(caught.shocked) d.chyron = textStrings["schockedPeep"];
    return caught.shocked;
}

function _cutAngry(d){

    var p = d.photoData;
    if(p.caughtAngry){
        
        d.audience_cutToTV();

        // Make ALL the watching normal peeps angry
        var world = d.scene.world;
        var peeps = world.peeps;
        peeps.filter(function(p){
            return (p._CLASS_=="NormalPeep" && p.isWatching);
        }).forEach(function(peep){
            var newPeep = new AngryPeep(d.scene, peep.type);                 
            world.replacePeep(peep, newPeep);
            newPeep.watchTV();
        });

        return true;
    }
    return false;

}
function _cutHelping(d){
    return false;
}
function _cutProtest(d){
    return false;
}
function _cutWeirdo(d){
    return false;
}
function _cutShocked(d){
    return false;
}

////////////////////////////////////////////
////////////////////////////////////////////
////////////////////////////////////////////
////////////////////////////////////////////
////////////////////////////////////////////
////////////////////////////////////////////


function Stage_Whatever(self){

    // HACK - The snobby one
    /*
    if(HACK){
        var snobby = new SnobbyPeep(self);
        self.world.addPeep(snobby);
        snobby.HACK_JUMPSTART();
    }
    */

    // Director
    self.director.callbacks = {
        takePhoto: function(d){
            d.chyron = textStrings["whatever"];
        },
        movePhoto: function(d){
            d.audience_movePhoto();
        },
        cutToTV: function(d){
            d.audience_cutToTV();
        }
    };

}


////////////////////////////////////////////
////////////////////////////////////////////
///////////// THE KILLINGS /////////////////
////////////////////////////////////////////
////////////////////////////////////////////

// What share of circles & squares are angry? (friends, triangles & the politician don't count)
function _angryRatio(scene, extra){
    var peeps = scene.world.peeps.filter(function(p){
        return (p._CLASS_=="NormalPeep" || p._CLASS_=="AngryPeep")
            && (p.type=="circle" || p.type=="square");
    });
    if(peeps.length==0) return 1;
    var angry = peeps.filter(function(p){ return p._CLASS_=="AngryPeep"; }).length;
    return Math.min(1, (angry+(extra||0))/peeps.length);
}

function _getPolitician(scene){
    return scene.world.peeps.filter(function(p){
        return p._CLASS_=="PoliticianPeep";
    })[0];
}

/*****
THE KILLINGS. Balanced: they take turns.
  #1 a square kills a circle, #2 a circle kills a square, #3 square kills circle, #4 circle kills square.
After each one, photograph the scene & pick the headline:
- leave the shapes out: the victim's side mourns, leaves flowers.
- name the shapes: the victim's side marches (one shape, walking slowly together), led by the politician.
A side's SECOND killing: if they haven't marched yet, the TV network won't let you leave the shapes out.
Once BOTH sides are marching: on to the escalation. (So: 2 to 4 killings.)
Only the newest body stays on screen.
*****/
function Stage_Killings(self){

    // Hats are over.
    self.world.peeps.slice(0).filter(function(peep){
        return peep.wearingHat;
    }).forEach(function(hatPeep){
        hatPeep.takeOffHat(true);
    });

    // From now on, shapes who still hang out together look like "traitors"
    self.friendsAreTraitors = true;

    // A few more friends who won't take sides
    new FriendGroup(self, ["circle","square","circle"], 810, 135); // top-right corner

    // Two politicians are already in town, smiling. One for each side.
    self.world.addPeep(new PoliticianPeep(self, "circle"));
    self.world.addPeep(new PoliticianPeep(self, "square"));

    var nextVictim = "circle";
    var killsOf = {circle:0, square:0};
    var marched = {circle:false, square:false};
    var marches = {};
    var body = null;
    var busy = false; // a killing is in progress / waiting to be photographed
    var finished = false;

    var _other = function(type){ return (type=="circle") ? "square" : "circle"; };

    // Pick someone to kill: an ordinary, visible peep
    var _pickVictim = function(type){
        var ok = function(p){
            return p._CLASS_=="NormalPeep" && p.type==type && !p.isWatching && !p.isMourning;
        };
        var candidates = self.world.peeps.filter(function(p){
            return ok(p) && p.x>200 && p.x<760 && p.y>180 && p.y<450;
        });
        if(candidates.length==0) candidates = self.world.peeps.filter(ok);
        if(candidates.length==0){
            var peep = new NormalPeep(self);
            peep.setType(type);
            peep.x = 300+Math.random()*360;
            peep.y = 200+Math.random()*200;
            self.world.addPeep(peep);
            return peep;
        }
        return candidates[Math.floor(Math.random()*candidates.length)];
    };

    // Fade out older bodies & blood: only the newest killing stays on screen
    var _clearOldBodies = function(){
        self.world.props.slice(0).filter(function(prop){
            return prop._CLASS_=="DeadBody" || prop._CLASS_=="Gore";
        }).forEach(function(prop){
            prop.isFresh = false;
            fadeOutProp(self, prop, 2);
        });
        self.world.bg.slice(0).filter(function(bg){
            return bg._CLASS_=="Blood";
        }).forEach(function(blood){
            fadeOutProp(self, blood, 2, true);
        });
    };

    var _startKilling = function(){
        if(finished) return;
        busy = true;
        _clearOldBodies();
        body = null;
        var victimType = nextVictim;
        nextVictim = _other(nextVictim);
        var victim = _pickVictim(victimType);
        var killer = new KillerPeep(self, _other(victimType), victim, function(b){
            body = b;
            killsOf[victimType]++;
        });
        self.world.addPeep(killer);
    };

    Tween_get({}).wait(_s(BEAT*2)).call(_startKilling);

    // The headline choice
    var _offerChoice = function(d, theBody){

        var p = d.photoData;
        var victimType = theBody.victimType;
        var forced = (killsOf[victimType]>=2 && !marched[victimType]);

        d.choice = {
            title: textStrings["chooseHeadline"],
            note: forced ? textStrings["bossOverride"] : null,
            options: [
                {
                    text: textStrings["murderPlain"],
                    disabled: forced,
                    onChoose: function(d){
                        d.chyron = textStrings["murderPlain"];
                        p.HIJACK = true;
                        p.audienceCircles = (victimType=="circle") ? 3 : 0;
                        p.audienceSquares = (victimType=="square") ? 3 : 0;
                        p.result = "plain";
                        p.body = theBody;
                    }
                },
                {
                    text: textStrings["murderRace_"+victimType],
                    onChoose: function(d){
                        d.chyron = textStrings["murderRace_"+victimType];
                        p.HIJACK = true;
                        p.audienceCircles = (victimType=="circle") ? 4 : 0;
                        p.audienceSquares = (victimType=="square") ? 4 : 0;
                        p.result = "race";
                        p.body = theBody;
                    }
                }
            ]
        };

    };

    var _afterHeadline = function(){
        busy = false;
        if(marched.circle && marched.square){
            finished = true;
            Stage_Angry_Escalation(self);
        }else{
            Tween_get({}).wait(_s(BEAT*7)).call(_startKilling);
        }
    };

    // Director
    self.director.callbacks = {
        takePhoto: function(d){

            d.tryChyron(function(d){
                var caught = d.caught({
                    body: {_CLASS_:"DeadBody", isFresh:true},
                    killer: {_CLASS_:"KillerPeep"}
                });
                if(caught.body){
                    _offerChoice(d, caught.body);
                    return true;
                }
                if(caught.killer){
                    d.chyron = caught.killer.hasKilled ? textStrings["catchTheBody"] : textStrings["somethingHappening"];
                    return true;
                }
                return false;
            })
            .otherwise(_chyPolitician)
            .otherwise(_chyMarch)
            .otherwise(_chyMemorial)
            .otherwise(_chyFriends)
            .otherwise(_chyAngry)
            .otherwise(function(d){
                // a body somewhere, but not caught on camera
                if(body && body.isFresh){
                    d.chyron = textStrings["catchTheBody"];
                    return true;
                }
                return false;
            })
            .otherwise(_chyPeeps);

        },
        movePhoto: function(d){
            d.audience_movePhoto();
        },
        cutToTV: function(d){

            var p = d.photoData;

            if(p.result=="plain"){

                // The victim's side watches... then goes to leave flowers.
                var b = p.body;
                b.isFresh = false;
                var memorial = new Memorial(self, b.x, b.y);
                self.world.addProp(memorial);
                d.audience_cutToTV(function(peep){
                    peep.watchTV();
                    var WAIT = Director.ZOOM_OUT_1_TIME + Director.SEE_VIEWERS_TIME + 1.2;
                    peep.setTimeout(function(){
                        _goMourn(peep, memorial);
                    }, _s(WAIT));
                });
                _afterHeadline();
                return;

            }

            if(p.result=="race"){

                var type = p.body.victimType;
                p.body.isFresh = false;

                // The victim's side gets angry, picks up signs, and forms a march right away.
                // (they watch the TV first, then walk over to their corner, led by their politician)
                var world = self.world;
                var march = marches[type];
                if(!march){
                    var cx = (type=="circle") ? 220 : 740;
                    march = new MarchGroup(self, type, cx, 400);
                    marches[type] = march;
                }
                d.audience_cutToTV(function(peep){
                    var marcher = new AngryPeep(self, peep.type);
                    world.replacePeep(peep, marcher);
                    march.join(marcher, textStrings["sign_"+type]);
                    marcher.watchTV();
                });

                // Not enough watchers around? Recruit a couple more of that shape.
                var recruits = world.peeps.filter(function(peep){
                    return peep._CLASS_=="NormalPeep" && peep.type==type && !peep.isWatching && !peep.isMourning;
                }).slice(0, Math.max(0, 4-march.members.length));
                recruits.forEach(function(peep){
                    var marcher = new AngryPeep(self, peep.type);
                    world.replacePeep(peep, marcher);
                    march.join(marcher, textStrings["sign_"+type]);
                    marcher.HACK_JUMPSTART();
                });

                self.world.peeps.filter(function(p){
                    return p._CLASS_=="PoliticianPeep" && p.assignedSide==type;
                }).forEach(function(p){ p.bounce = 1.6; });

                marched[type] = true;
                _afterHeadline();
                return;

            }

            // Otherwise, nothing special
            d.tryCut2TV(_cutPressure)
             .otherwise(_cutAngry)
             .otherwise(_cutHats)
             .otherwise(_cutPeeps);

        }
    };

}

function _chyMarch(d){
    var caught = d.caught({
        marcher: {_CLASS_:"AngryPeep", isShouting:false}
    });
    if(caught.marcher && caught.marcher.march){
        d.chyron = textStrings[(caught.marcher.type=="circle") ? "marchCircles" : "marchSquares"];
        return true;
    }
    return false;
}

// Walk to the memorial, stand there sadly a while, then go on.
function _goMourn(peep, memorial){
    if(peep.scene.world.peeps.indexOf(peep)<0) return;
    var tx = memorial.x + (Math.random()-0.5)*90;
    var ty = memorial.y + (Math.random()<0.5 ? -20 : 25) + (Math.random()-0.5)*10;
    var dx = tx-peep.x, dy = ty-peep.y;
    var dist = Math.sqrt(dx*dx+dy*dy);
    peep.isWalking = true;
    peep.direction = Math.atan2(dy,dx);
    peep.speed = 1.8;
    peep.faceMC.gotoAndStop(7); // sad
    peep.setTimeout(function(){
        peep.stopWalking(true);
        peep.flip = (memorial.x>peep.x) ? 1 : -1;
        peep.faceMC.gotoAndStop(7);
        peep.isMourning = true;
    }, Math.max(1, Math.round(dist/1.8)));
    peep.setTimeout(function(){
        peep.isMourning = false;
        peep.faceMC.gotoAndStop(0);
        peep.startWalking();
    }, Math.round(dist/1.8)+_s(9));
}

function _chyPolitician(d){
    var caught = d.caught({
        politician: {_CLASS_:"PoliticianPeep"}
    });
    if(caught.politician){
        // Once "his" side is marching, he's all over the news with them
        var side = caught.politician.assignedSide;
        var marching = (d.scene.marchGroups||[]).some(function(g){
            return g.type==side && g.members.length>0;
        });
        d.chyron = marching ? textStrings["politician_"+side] : textStrings["politicianIdle"];
        return true;
    }
    return false;
}

function _chyMemorial(d){
    var caught = d.caught({
        memorial: {_CLASS_:"Memorial"},
        mourner: {_CLASS_:"NormalPeep", isMourning:true}
    });
    if(caught.memorial || caught.mourner){
        d.photoData.audience = 0;
        d.chyron = textStrings["memorial"];
        return true;
    }
    return false;
}


// "Silence is complicity?": the watchers get angry, go find that friend, and yell at them.
function _cutPressure(d){
    var p = d.photoData;
    var friend = p.pressureFriend;
    if(!friend) return false;
    var scene = d.scene;
    var world = scene.world;
    d.audience_cutToTV(function(peep){
        var angry = new AngryPeep(scene, peep.type);
        world.replacePeep(peep, angry);
        angry.watchTV();
        // after watching: walk over to the "traitor"
        var _u = angry.callbacks.update;
        angry.callbacks.update = function(a){
            if(_u) _u(a);
            if(angry.isWatching || angry.isShouting) return;
            if(world.peeps.indexOf(friend)<0 || friend.leaving){ return; }
            var dx = friend.x-angry.x, dy = friend.y-angry.y;
            if(dx*dx+dy*dy > 70*70){
                angry.direction = Math.atan2(dy,dx);
                angry.speed = 2;
            }
        };
    });
    return true;
}
