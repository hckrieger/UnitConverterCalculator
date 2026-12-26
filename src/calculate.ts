import type { CalculationData, JobData } from "./data-interfaces";
import { getElementByType, attachChildContent, setItem } from "./utility-functions"
import { CalcType } from "./main";
import { jobs, selectedJob } from "./job-management";




export function CalculationLogic(calcType: CalcType)
{
    const calcDataBtn: HTMLButtonElement = getElementByType<HTMLButtonElement>("calcDataBtn");
    const calcClearBtn: HTMLButtonElement = getElementByType<HTMLButtonElement>("calcClearBtn");
    const calcForm: HTMLFormElement = getElementByType<HTMLFormElement>("calcForm");

    // Trigger event when user clicks on submit button
    calcDataBtn.addEventListener('click', e => {
        e.preventDefault() 

        ClearCalcInputErrors(); //Clear any previous errors before validating new input

        let calculationData: CalculationData = CalculateData(calcType); //Calculate the data based on user input
        
        if (ValidateCalcData(calculationData, calcType)) //Check if the data is valid
        {
            AddDataToTable(calculationData, calcType);  //Add the data to the table if valid

            // Scroll to the bottom of the page to show the user the results
            // And scroll the table to the left to show the user the first column of data
            window.scrollTo({
                top: document.body.scrollHeight,
                behavior: 'smooth' // optional: 'auto' for instant scroll
            });
            const calcDisplayTable: HTMLElement = getElementByType<HTMLElement>("calcDisplayTable");
            calcDisplayTable.scrollLeft = 0;
        }
        else //If the data is invalid, hide the table and display the errors
            getElementByType<HTMLElement>("calcDisplaySection").style.display = "none";
        
    });

    // Trigger event when user clicks on clear button
    calcClearBtn.addEventListener('click', e => {
        e.preventDefault();
        // Clear the form and hide the table when the user clicks on the clear button
        ClearCalcInputErrors();
        calcForm.reset();
        getElementByType<HTMLElement>("calcDisplaySection").style.display = "none";

    });
}

const totalQtyInput: HTMLInputElement = getElementByType<HTMLInputElement>("totalQty");
const stackQtyInput: HTMLInputElement = getElementByType<HTMLInputElement>("stackQty");
const stacksInLayerInput: HTMLInputElement = getElementByType<HTMLInputElement>("stacksInLayer");
const layersOnLoadInput: HTMLInputElement = getElementByType<HTMLInputElement>("layersOnLoad");
const calcIdInput: HTMLInputElement = getElementByType<HTMLInputElement>("calcIdInput");

let totalQtyErrorUl = getElementByType<HTMLUListElement>("totalQtyErrors");
let stackQtyErrorUl = getElementByType<HTMLUListElement>("stackQtyErrors");
let stacksInLayerErrorUl = getElementByType<HTMLUListElement>("stacksInLayerErrors");
let layersOnLoadErrorUl = getElementByType<HTMLUListElement>("layersOnLoadErrors");
let calcIdErrorsUl = getElementByType<HTMLUListElement>("calcIdErrors");

function ClearCalcInputErrors(): void  //Clear any previous errors before validating new input
{
    totalQtyErrorUl.innerHTML = "";
    stackQtyErrorUl.innerHTML = "";
    stacksInLayerErrorUl.innerHTML = "";
    layersOnLoadErrorUl.innerHTML = "";
    calcIdErrorsUl.innerHTML = "";

    totalQtyInput.classList.remove("is-invalid");
    stackQtyInput.classList.remove("is-invalid");
    stacksInLayerInput.classList.remove("is-invalid");
    layersOnLoadInput.classList.remove("is-invalid");
    calcIdInput.classList.remove("is-invalid");
}

function ValidateCalcData(data: CalculationData, calcType: CalcType): boolean //Validate the data and return true if valid, false if invalid
{
    let errors: number = 0;

    if (calcType === CalcType.JobCalc)
    {
        if (!calcIdInput.value)
        {
            errors++;
            calcIdInput.classList.add("is-invalid");
            attachChildContent(calcIdErrorsUl, "li", "textContent", "Value must not be empty");
        } else if (Number(calcIdInput.value) < 0)
        {
            errors++;
            calcIdInput.classList.add("is-invalid");
            attachChildContent(calcIdErrorsUl, "li", "textContent", "Value must not be negative");
        }
    }


    if (!totalQtyInput.value) //Check if total quantity input is empty
    {
        errors++;
        totalQtyInput.classList.add("is-invalid");
        attachChildContent(totalQtyErrorUl, "li", "textContent", "Value must not be empty");
    }

    if (totalQtyInput.value && (data.total < 100 || data.total > 1000000)) //Check if total quantity input is within the range of 100-1,000,000
    {
        attachChildContent(totalQtyErrorUl, "li", "textContent", "value must be within 100-1,000,000");
        totalQtyInput.classList.add("is-invalid");
        errors++;
    }

    if (stackQtyInput.value && (data.stackQty > 200 || data.stackQty < 1)) //Check if stack quantity input is within the range of 1-200
    {
        attachChildContent(stackQtyErrorUl, "li", "textContent", "value must be within 1-200");
        stackQtyInput.classList.add("is-invalid");
        errors++;
    }
        
    if (stacksInLayerInput.value && (data.stacksInLayer < 6 || data.stacksInLayer > 64)) //Check if stacks in layer input is within the range of 6-64
    {
        stacksInLayerInput.classList.add("is-invalid");
        attachChildContent(stacksInLayerErrorUl, "li", "textContent", "value must be within 6-64");
        errors++
    }
        
    if (layersOnLoadInput.value && (data.layersOnLoad > 32 || data.layersOnLoad < 1)) //Check if layers on load input is within the range of 1-32
    {
        layersOnLoadInput.classList.add("is-invalid");
        attachChildContent(layersOnLoadErrorUl, "li", "textContent", "value must within 1-32");
        errors++;
    }

    if (data.layerQty > data.total) //Check if layer quantity is greater than total quantity
    {
        totalQtyInput.classList.add("is-invalid");
        attachChildContent(totalQtyErrorUl, "li", "textContent", "total can't be less than layer quantity")
        errors++;
    }
        
    if (data.stackQty > data.total) //Check if stack quantity is greater than total quantity
    {
        stackQtyErrorUl.classList.add("is-valid");
        attachChildContent(stackQtyErrorUl, "li", "textContent", "value can't be greater than total");
        errors++;
    }

    if (!stackQtyInput.value && (stacksInLayerInput.value || layersOnLoadInput.value)) //Check if stack quantity input is empty and stacks in layer or layers on load input is not empty
    {
        attachChildContent(stackQtyErrorUl, "li", "textContent", "value can't be empty if any inputs below are not empty");
        stackQtyInput.classList.add("is-invalid");
        errors++;       
    }

    if (!stacksInLayerInput.value && layersOnLoadInput.value) //Check if stacks in layer input is empty and layers on load input is not empty
    {
        attachChildContent(stacksInLayerErrorUl, "li", "textContent", "value can't be empty if input below is not empty");
        stacksInLayerInput.classList.add("is-invalid");
        errors++;        
    }
    
    //Return false if there are any errors, true if there are no errors
    if (errors > 0)
        return false;

    return true;
}

function CalculateData(calcType: CalcType) : CalculationData //Calculate the data based on user input and return it as a CalculationData object
{
    //This is the mathematical formula for converting the total into the number of full loads, leftover layers, leftover stacks, and leftover Units based on the user input for stack quantity, stacks in layer, and layers on load
    
    let id: number = (calcType === CalcType.JobCalc) ? Number(calcIdInput.value) : -1;
    let totalQtyValue = totalQtyInput.value;

    let totalQty : number = Number(totalQtyValue);
    let stackQty : number = Number(stackQtyInput.value);
    let stacksInLayer : number = Number(stacksInLayerInput.value);
    let layersOnLoad : number = Number(layersOnLoadInput.value);

    let layerQty: number = stackQty * stacksInLayer;
    let fullLoadQty: number = layerQty * layersOnLoad;

    let fullLoads: number = (fullLoadQty > 0) ? Math.floor(totalQty / fullLoadQty) : 0;

    let qtyInFullLoads: number = fullLoads * fullLoadQty;
    let qtyInPartialLoad: number = totalQty - qtyInFullLoads;

    let leftoverLayers: number = (layerQty > 0) ? Math.floor(qtyInPartialLoad / layerQty) : 0;
    let partialLayerQtyOnPartialLoad: number = qtyInPartialLoad - (leftoverLayers * layerQty);

    let leftoverStacks: number = (stackQty > 0) ? Math.floor(partialLayerQtyOnPartialLoad / stackQty) : 0;

    let leftoverUnits: number = partialLayerQtyOnPartialLoad - (stackQty * leftoverStacks);
    
    let data: CalculationData = {
        id: id,
        total: totalQty, 
        fullLoads: fullLoads, 
        leftoverLayers: leftoverLayers, 
        leftoverStacks: leftoverStacks,
        leftoverUnits: leftoverUnits,
        stackQty: stackQty,
        stacksInLayer: stacksInLayer,
        layerQty: layerQty,
        layersOnLoad: layersOnLoad,
        fullLoadQty: fullLoadQty,
        qtyInFullLoads: qtyInFullLoads,
        partialLoadQty: qtyInPartialLoad 
    };
    
    return data;
}

function AddDataToTable(data: CalculationData, calcType: CalcType) {  //Add the calculated data to the table and display it to the user

    const tbody: HTMLTableElement = getElementByType<HTMLTableElement>("dataTableBody");

    if (calcType == CalcType.QuickCalc)
    {
        if (tbody.rows.length > 0)  //If there are any rows in the table, delete the first row to clear previous data
            tbody.deleteRow(0);        
    } 


    // Show the table to the user
    getElementByType<HTMLElement>("calcDisplaySection").style.display = "block";

    // Create a new row in the table and append it to the tbody
    let tr = document.createElement("tr");
    tbody.appendChild(tr);

    // Create the pluralized names for the data to display to the user
    let fullLoadsNamePlural: string = (data.fullLoads === 1) ? "Load" : "Loads";
    let layersNamePlural: string = (data.leftoverLayers === 1) ? "Layer": "Layers";
    let stacksNamePlural: string = (data.leftoverStacks === 1) ? "Stack" : "Stacks";

    // Create the HTML for the quick info section to display to the user
    let coreInfo: string = `<div class='quickInfo'>
                                <div class="quickInfoElement" id="fullLoadsli">${data.fullLoads} ${fullLoadsNamePlural}</div>
                                <div class="quickInfoElement" id="leftoverLayersli">${data.leftoverLayers} ${layersNamePlural}</div>
                                <div class="quickInfoElement" id="leftoverStacksli">${data.leftoverStacks} ${stacksNamePlural}</div>
                                <div class="quickInfoElement" id="leftoverUnitsli">${data.leftoverUnits} Odd</div>
                            </div>`;

    // Hide the elements in the quick info section if their values are 0
    if (data.fullLoads === 0)
        getElementByType<HTMLElement>("fullLoadsli").style.display = "none";
    
    if (data.leftoverLayers === 0)
        getElementByType<HTMLElement>("leftoverLayersli").style.display = "none";

    if (data.leftoverStacks === 0)
        getElementByType<HTMLElement>("leftoverStacksli").style.display = "none";

    if (data.leftoverUnits === 0)
        getElementByType<HTMLElement>("leftoverUnitsli").style.display = "none";

    if (calcType === CalcType.JobCalc && selectedJob !== null)
    {
        selectedJob?.calculations.push(data);
        
        for (let j = 0; j < jobs.length; j++)
        {
            if (jobs[j]?.jobNumber === selectedJob.jobNumber)
            {
                jobs[j] = selectedJob;
                setItem<JobData[]>("jobData", jobs);
                break;
            }
        }

        for (let i = 0; i < selectedJob.calculations.length; i++)
            AddRow(selectedJob.calculations[i] as CalculationData);
        
    } else {
        AddRow(data);
    }

    

    function AddRow(data: CalculationData): void {
        // Add the data to the table row and display it to the user
        if (calcType === CalcType.JobCalc)
        {
            attachChildContent(tr, "td", "textContent", calcIdInput.value)
        }
        attachChildContent(tr, "td", "innerHTML", coreInfo);
        attachChildContent(tr, "td", "textContent", data.stackQty.toString());
        attachChildContent(tr, "td", "textContent", data.stacksInLayer.toString());
        attachChildContent(tr, "td", "textContent", data.layerQty.toString());
        attachChildContent(tr, "td", "textContent", data.layersOnLoad.toString());
        attachChildContent(tr, "td", "textContent", data.fullLoadQty.toString());
        attachChildContent(tr, "td", "textContent", data.fullLoads.toString());
        attachChildContent(tr, "td", "textContent", data.qtyInFullLoads.toString());
        attachChildContent(tr, "td", "textContent", data.partialLoadQty.toString());
        attachChildContent(tr, "td", "textContent", data.total.toString());
    }


}

// function readCalcRowsFromJob(): void 
// {
//     if (selectedJob !== null)
//     {
//         for (let c = 0; c < selectedJob.calculations.length; c++)
//         {
//             AddRow(selectedJob.calculations[c] as CalculationData);
//         }
//     }
// }



