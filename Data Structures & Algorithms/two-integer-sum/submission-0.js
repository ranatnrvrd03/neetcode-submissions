class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const seen = new Map();   // sayı -> indeks

        for (let i = 0; i < nums.length; i++) {
            const diff = target - nums[i];   // bu sayının eşi

            if (seen.has(diff)) {
                return [seen.get(diff), i];   // küçük indeks önce
            }

            seen.set(nums[i], i);
        }

        return [];   // soru bir cevabın kesin olduğunu söylüyor, buraya gelinmez
    }
}