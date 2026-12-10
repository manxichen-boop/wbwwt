/**************************************

SHAPES:
circle = 0, square = 1, triangle = 2 (frame index in body sprites)

**************************************/

function shapeFrame(type){
	if(type=="square") return 1;
	if(type=="triangle") return 2;
	return 0;
}

// Clean (unbloodied) corpse frames in gore_bodies
function corpseFrame(type){
	return (type=="square") ? 3 : 2;
}
