// 1. Two sum - input array is sorted
function twoSum(num, target){
    let left = 0;
    let right = num.length - 1;

    while(left < right){
        let sum = num[left] + num[right];

        if(sum === target){
            return [left+1, right+1];
        }
        else if(sum<target){
            left++;
        }else{
            right--;
        }
    }
}
console.log(twoSum([10,20,30,0,50],70));


// repeat 
function TwoSum(num, target){
let left = 0;
let right = num.length - 1;

while(left < right){
let sum = num[left] + num[right];

if(sum ===target){
    return [left + 1, right + 1];
}else if(sum < target){
    left++;
}else{
    right--;
}
}
}
console.log(TwoSum([20,30,40,50,60,70],60));