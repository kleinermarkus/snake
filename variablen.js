var mw = 150;
var mh = 210;
var mb = 1;
var fw = 15;
// "top" ist im Browser eine read-only Fenster-Eigenschaft (window.top),
// deshalb heißen die Positionsvariablen jetzt topPos/leftPos.
var topPos = 80;
var leftPos = 80;
var startl = 3;
var level = 3;
var speed = 400;
var border = 1;
var futter = "eat.gif";
var bilds = "snake.gif";

// #### Arrays für Objekte #####
var fields = new Array();
var snakefields = new Array();
var change = new Array();
var walls = new Array();

//#### Bilder ####
var bilder = new Array();
bilder["wall1"] = "wall1.gif";

// #### Sonderfutter zum fressen ####
var s_futter_time = 10;
var timerid_timer;
var s_timer_start;
var s_timer_now;
var s_funktionen = 1;
var abstand_timer = 100;
var s_futter = new Array();
s_futter["n"] = "1";
s_futter["x"] = "-1";
s_futter["y"] = "-1";


var fay;
var fax;
var i;
var x;
var y;
var f;
var p = 0;
var name;
var posx;
var posy;
var futterx;
var futtery;
var timerid;
var richtung = "r";
var go = 1;
var next_zustand;
