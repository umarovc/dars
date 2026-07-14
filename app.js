// map 




// Array.prototype.myMap = function(callback) {
//     for(let index =0; index <8; index++){
//         callback("Toshmaat")
//     }
//     return[];
// }
// const array2 =[1,2,3,4,5,6,7,8];
// array2.map((value)=>console.log(value));
// const res = array2.myMap((value)=>console.log(value));


// forEach

// Array.prototype.myForEach = function(callback){
//     for (let index = 0; index < array2.length; index++){
//         callback(array2[index]);
//     }
// }

// array2.myForEach((value)=>console.log( "Element:",value));


//  filter 


// Array.prototype.myFilter = function(callback){
//     const result = [];
//      for (let index = 0; index < array2.length; index++){
//         if(callback(array2[index])===true ){
//             result.push(array2[index]);
//         }
//      }
//          return result;

// }
// const juftSonlar=array2.myFilter((value)=>value % 2 === 0);
// console.log(juftSonlar);

// find


// Array.prototype.myFind = function(callback){
//      for (let index = 0; index < array2.length; index++){
//          if(callback(array2[index])===true ){
//             return array2[index];
//      }
//  }
//  return undefined;
// }
// const topilganSon=array2.myFind((value)=>value === 5);
// console.log(topilganSon);



// includes 




// Array.prototype.myIncludes = function(searchElement){
//      for (let index = 0; index < array2.length; index++)
//      {
//         if (array2[index]===searchElement){
//             return true;
//         }
//      }
//    return false;
// }
// console.log(array2.myIncludes(5));
// console.log(array2.myIncludes(10));