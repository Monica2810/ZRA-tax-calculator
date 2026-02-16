// Initialize variables to store salary and deduction values
let basicPay=0;
let allowance=0;
let statutoryContribution=0;
let grossValue=0;
let nationalHealthInsuranceValue=0;
let napsaValue=0;
let totalContribution=0;
let totalDeductions=0;
let netPayValue=0;

// Main function to calculate all pay and deduction values
function calculatePay(){
    
    // Get values from input fields, default to 0 if empty
    basicPay=parseFloat(document.getElementById("basicPay").value) || 0;
    allowance=parseFloat(document.getElementById("allowance").value) || 0;
    statutoryContribution=parseFloat(document.getElementById("statutoryContribution").value) || 0;

    
    // Calculate gross pay (basic pay + allowances)
    grossValue = basicPay + allowance;

    
    // Calculate National Health Insurance as 1% of basic pay
    nationalHealthInsuranceValue=basicPay * 0.01;

    
    // Calculate NAPSA as 5% of basic pay
    napsaValue=basicPay*0.05;

    // Calculate total deductions (NAPSA + Health Insurance + Statutory)
    totalDeductions=napsaValue + nationalHealthInsuranceValue + statutoryContribution;
    totalContribution = totalDeductions;

    

    // Calculate net pay (gross pay minus total deductions)
    netPayValue = grossValue - totalDeductions;


    // Update the display with calculated values (formatted to 2 decimal places)
    document.getElementById("grossValue").textContent = grossValue.toFixed(2);
    document.getElementById("nationalHealthInsuranceValue").textContent = nationalHealthInsuranceValue.toFixed(2);
    document.getElementById("napsaValue").textContent=napsaValue.toFixed(2);
    document.getElementById("totalContributionValue").textContent=totalContribution.toFixed(2);
    document.getElementById("totalDeductionsValue").textContent=totalDeductions.toFixed(2);
    document.getElementById("netPayValue").textContent = netPayValue.toFixed(2);
     
}  
// Function to clear all fields and reset values
function clearFields(){
    // Reset all displayed values to 0.00
    document.getElementById("grossValue").textContent = "0.00";
    document.getElementById("nationalHealthInsuranceValue").textContent = "0.00";
    document.getElementById("napsaValue").textContent="0.00";
    document.getElementById("totalContributionValue").textContent="0.00";
    document.getElementById("totalDeductionsValue").textContent="0.00";
    document.getElementById("netPayValue").textContent = "0.00";

}

// Attach event listeners to input fields to recalculate on change
// Automatically recalculate when user types in basic pay field
document.getElementById("basicPay").addEventListener("input", calculatePay);
// Automatically recalculate when user types in allowance field
document.getElementById("allowance").addEventListener("input", calculatePay);
// Automatically recalculate when user types in statutory contribution field
document.getElementById("statutoryContribution").addEventListener("input", calculatePay);

// Attach event listener to clear button
// Clear all fields when user clicks the clear button
document.getElementById("clear").addEventListener("click", clearFields);
