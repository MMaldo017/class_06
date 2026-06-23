var twoSum = function(nums, target) {
    
    //create a new array to put the indices in
    let arr = [];
    //iterate through nums array
    for(let i = 0; i < nums.length; i++){
            //nested for loop to iterate through nums array (different pointer)
        for(let j = i + 1; j < nums.length; j++){
           let result =  nums[i] + nums[j];
           //check to see if result is equal to target
           if(result === target){
                //add the indices to the arr array
                arr.push(i,j)
           }
        }
    };

    //return a new array of the indices of nums array
    return arr;
};


 
var removeDuplicates = function(nums) {
    let k = 1 //this is bc the first index will always be unique so you dont have to compare it.  K also represents the start of the unique numbers and will added to by 1 everytime there is a unique number
    //loop through nums
    for(let i = 0; i < nums.length - 1; i++){  //this is -1 length bc you do not need to compare the last element to anything so you only need to go to the second to last index to compare it to the last index
    if(nums[i] !== nums[i + 1]){//comparing and if they are not equal than nums[i+1] is unique
        nums[k] = nums[i + 1]
        k++;//add k by one everytime the loop runs into a unique number
        

    }

    }


    return k
    
};