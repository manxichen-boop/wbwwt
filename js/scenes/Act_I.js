/*****************************

ACT I: THE SETUP
1. Hat guy
2. Friends: a circle, a square & a triangle playing together
// then let's start escalating...

******************************/

function Stage_Start(self){

    // Create Peeps
    self.world.clearPeeps();
    self.world.addBalancedPeeps(16);

}

function Stage_Hat(self){

	// A Hat Guy
	var hat = new HatPeep(self);
    self.world.addPeep(hat);

    // Director
    self.director.callbacks = {
        takePhoto: function(d){

            // DECLARATIVE
            d.tryChyron(function(d){
                var p = d.photoData;
                var caught = d.caught({
                    hat: {_CLASS_:"HatPeep"}
                });
                if(caught.hat){
                    p.audience = 3;
                    p.caughtHat = caught.hat;
                    d.chyron = textStrings["niceHat"];
                    return true;
                }
                return false;
            }).otherwise(_chyPeeps);

        },
        movePhoto: function(d){
            d.audience_movePhoto();
        },
        cutToTV: function(d){

            // If you did indeed catch a hat peep...
            var p = d.photoData;
            if(p.caughtHat){
                self.world.addBalancedPeeps(1); // Add with moar!
                d.audience_cutToTV(function(peep){
                    peep.wearHat();
                }); // make all viewers wear HATS!
                p.caughtHat.kill(); // Get rid of hat
                Stage_Friends(self); // Next stage
            }else{
                d.audience_cutToTV();
            }

        }
    };

}

function Stage_Friends(self){

    // FRIENDS: three shapes, playing together
    new FriendGroup(self, ["circle","square","triangle"], 150, 135); // top-left corner

    // Director
    self.director.callbacks = {
        takePhoto: function(d){
            d.tryChyron(_chyFriends)
             .otherwise(_chyHats)
             .otherwise(_chyPeeps);
        },
        movePhoto: function(d){
            d.audience_movePhoto();
        },
        cutToTV: function(d){

            d.tryCut2TV(_cutHats)
             .otherwise(_cutPeeps);

            // And whatever happens, just go to the next stage
            // ACT II!!!
            Stage_Screamer(self);

        }
    };

}

///////////////////////////////////////
///////////////////////////////////////
////// DECLARATIVE CHYRON MODULES /////
///////////////////////////////////////
///////////////////////////////////////

// Shapes getting along: nobody wants to watch that.
function _chyFriends(d){
    var p = d.photoData;
    var caught = d.caught({
        friend: {_CLASS_:"FriendPeep"},
        friends: {_CLASS_:"FriendPeep", returnAll:true},
        reluctant: {_CLASS_:"ReluctantPeep"}
    });

    // Someone who gave in and joined the march
    if(caught.reluctant){
        d.chyron = textStrings["reluctantJoins"];
        return true;
    }

    // Once a side is marching, the news calls its friends out: "silence is complicity?"
    var marching = (d.scene.marchGroups||[]).filter(function(g){ return g.members.length>0; })
        .map(function(g){ return g.type; });
    var target = (caught.friends||[]).filter(function(f){
        return marching.indexOf(f.type)>=0 && !f.leaving;
    })[0];
    if(target){
        p.HIJACK = true;
        p.audienceCircles = (target.type=="circle") ? 2 : 0;
        p.audienceSquares = (target.type=="square") ? 2 : 0;
        p.pressureFriend = target;
        d.chyron = textStrings["silenceComplicity"];
        return true;
    }

    if(caught.friend){
        p.audience = 0;
        d.chyron = d.scene.friendsAreTraitors ? textStrings["soberShapes"] : textStrings["friendsPlaying"];
        return true;
    }
    return false;
}

function _chyLovers(d){
    var p = d.photoData;
    var caught = d.caught({
        lover: {_CLASS_:"LoverPeep"}
    });
    if(caught.lover){
        if(caught.lover.isEmbarrassed){
            d.chyron = textStrings["outtaHere"];
        }else{
            p.caughtLovers = true;
            p.forceChyron = true;
            d.chyron = textStrings["getARoom"];
        }
        return true;
    }
    return false;
}
function _chyHats(d){
    var p = d.photoData;
    var caught = d.caught({
        hat: {_CLASS_:"NormalPeep", wearingHat:true}
    });
    if(caught.hat){
        p.audience = 1;
        p.caughtHat = true;
        d.chyron = textStrings["notCoolAnymore"];
        return true;
    }
    return false;
}
function _chyPeeps(d){
    var p = d.photoData;
    if(d.scene.camera.isOverTV(true)){
        d.chyron = textStrings["tvOnTv"];
    }else{
        var caught = d.caught({
            peeps: {_CLASS_:"NormalPeep", returnAll:true},
            crickets: {_CLASS_:"Cricket", returnAll:true}
        });
        if(caught.crickets.length>0){
            p.CAUGHT_A_CRICKET = true;
            if(caught.crickets.length==1){
                d.chyron = textStrings["cricky"];
            }else{
                d.chyron = textStrings["tooManyCrickets"];
            }
        }else if(caught.peeps.length>0){
            if(caught.peeps.length==1){
                d.chyron = textStrings["normalPeep"];
            }else{
                d.chyron = textStrings["normalPeeps"];
            }
        }else{
            p.ITS_NOTHING = true;
            d.chyron = textStrings["wowNothing"];
        }
    }
    return true;
}

///////////////////////////////////////
///////////////////////////////////////
///// DECLARATIVE CUTTING MODULES /////
///////////////////////////////////////
///////////////////////////////////////

function _cutLovers(d){
    var p = d.photoData;
    if(p.caughtLovers){
        // Crickets
        d.audience_cutToTV();
        // MAKE LOVERS EMBARRASSED
        d.scene.world.peeps.filter(function(peep){
            return peep._CLASS_=="LoverPeep";
        }).forEach(function(lover){
            lover.makeEmbarrassed();
        });
        return true;
    }else{
        return false;
    }
}
function _cutHats(d){
    var p = d.photoData;
    if(p.caughtHat){
        // Only get the hat-wearers, make 'em take off the hat.
        d.audience_cutToTV(
            function(peep){ peep.takeOffHat(); },
            function(peep){ return peep.wearingHat; }
        );
        return true;
    }else{
        // And if not, have them decrease by 1 each time anyway.
        var hatPeeps = d.scene.world.peeps.slice(0).filter(function(peep){
            return peep.wearingHat;
        });
        if(hatPeeps.length>0){
            var randomIndex = Math.floor(Math.random()*hatPeeps.length);
            hatPeeps[randomIndex].takeOffHat(true);
        }
        return false;
    }
}
function _cutPeeps(d){
    d.audience_cutToTV();
    return true;
}
