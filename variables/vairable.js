let Name = "Tofik"
let Number = 23;
let truthfalse = true

const Name1 = "Tofik"
const Number2 = 23;

var a = "Tofik"

// There are main three type of variable in js  
// 1. Let 2.Const 3.Var
// An variable are used as cantainer in JS to store any value 
// We Can used Latter in program. 

// ===== Scope of variable ====== 
// There Are are three type of scope in js 
// ============ 1. Gobal scope ==========
// The Global Scope ARe the type of zScope where an variable
// are decleare on top of program we can used anywhear

// ========== 2. Funcetion Scope ==========
//  The Funcetion Scope are the type of scope where an
// variable are declear inside an funcetion and we can used 
// In the declear funcetion only { let a = "Tofik"} 

// ========= 3. Block Scope ===========
// Block Scope means we can used the variable
// if they are declear inside an {}

// Redeclreation & Reassignment 
// ============= Redeclreation =============
// Redeclreation are the ay to dcleare an new variable with 
// same name of variable and declear an value . 
// It is allowed in Var but it come with probleme

// ============= Reassignment =============
// Reassignment are way to assign or an update 
// and value of decleared variableit allowed in 
// Let but
//  ++ Note:- Redeclreatio are restrected in let 
// examples:--- of Reassignment in let 

let car;
car = "BMW"
car = "Farari"

// ========= Temprary Dead Zone (TDZ) ============
// TDZ in js are noeting but we can not acees an 
// variable before it intelize 
// ++ Note :- If we call the variable first then declear it 
// The Js are know abot the declear before after we declear it 
// first

//================= Hoisting =============
// The Hoisting in jS are the processs weher 
// adn variable are fevided into two part 
// decleartion and intelize
// The declear part are  going top of the program 
// and intelize are keep there 
// e.g- Hoisting

console.log(a);

var a = "Tofik"
