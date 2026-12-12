const calcForm: HTMLFormElement = getElementByType<HTMLFormElement>("calcForm");
const calcDataBtn: HTMLButtonElement = getElementByType<HTMLButtonElement>("calcDataBtn");
const calcClearBtn: HTMLButtonElement = getElementByType<HTMLButtonElement>("calcClearBtn")
const tbody: HTMLTableElement = getElementByType<HTMLTableElement>("dataTableBody");
const calcDisplayTable: HTMLElement = getElementByType<HTMLElement>("calcDisplayTable");

const totalQtyInput: HTMLInputElement = getElementByType<HTMLInputElement>("totalQty");
const liftQtyInput: HTMLInputElement = getElementByType<HTMLInputElement>("liftQty");
const liftsInLayerInput: HTMLInputElement = getElementByType<HTMLInputElement>("liftsInLayer");
const layersOnSkidInput: HTMLInputElement = getElementByType<HTMLInputElement>("layersOnSkid");

interface CalculationData //Define the structure of the data that will be calculated and displayed to the user
{
    total: number;
    fullSkids: number;
    leftoverLayers: number;
    leftoverLifts: number;
    leftoverBooks: number;
    liftQty: number;
    liftsInLayer: number;
    layerQty: number;
    layersOnSkid: number;
    fullSkidQty: number;
    qtyInFullSkids: number;
    partialSkidQty: number;
}

// Trigger event when user clicks on submit button
calcDataBtn.addEventListener('click', e => {
    e.preventDefault() 

    ClearCalcInputErrors(); //Clear any previous errors before validating new input

    let calculationData: CalculationData = CalculateData(); //Calculate the data based on user input
    
    if (ValidateCalcData(calculationData)) //Check if the data is valid
    {
        AddDataToTable(calculationData);  //Add the data to the table if valid

        // Scroll to the bottom of the page to show the user the results
        // And scroll the table to the left to show the user the first column of data
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth' // optional: 'auto' for instant scroll
        });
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
    tbody.innerHTML = "";
    calcForm.reset();
    getElementByType<HTMLElement>("calcDisplaySection").style.display = "none";
    ClearCalcInputErrors();

});

let totalQtyErrorUl = getElementByType<HTMLUListElement>("totalQtyErrors");
let liftQtyErrorUl = getElementByType<HTMLUListElement>("liftQtyErrors");
let liftsInLayerErrorUl = getElementByType<HTMLUListElement>("liftsInLayerErrors");
let layersOnSkidErrorUl = getElementByType<HTMLUListElement>("layersOnSkidErrors");

function ClearCalcInputErrors(): void  //Clear any previous errors before validating new input
{
    totalQtyErrorUl.innerHTML = "";
    liftQtyErrorUl.innerHTML = "";
    liftsInLayerErrorUl.innerHTML = "";
    layersOnSkidErrorUl.innerHTML = "";

    totalQtyInput.classList.remove("is-invalid");
    liftQtyInput.classList.remove("is-invalid");
    liftsInLayerInput.classList.remove("is-invalid");
    layersOnSkidInput.classList.remove("is-invalid");
}

function ValidateCalcData(data: CalculationData): boolean //Validate the data and return true if valid, false if invalid
{
    let errors: number = 0;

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

    if (liftQtyInput.value && (data.liftQty > 200 || data.liftQty < 1)) //Check if lift quantity input is within the range of 1-200
    {
        attachChildContent(liftQtyErrorUl, "li", "textContent", "value must be within 1-200");
        liftQtyInput.classList.add("is-invalid");
        errors++;
    }
        
    if (liftsInLayerInput.value && (data.liftsInLayer < 6 || data.liftsInLayer > 64)) //Check if lifts in layer input is within the range of 6-64
    {
        liftsInLayerInput.classList.add("is-invalid");
        attachChildContent(liftsInLayerErrorUl, "li", "textContent", "value must be within 6-64");
        errors++
    }
        
    if (layersOnSkidInput.value && (data.layersOnSkid > 32 || data.layersOnSkid < 1)) //Check if layers on skid input is within the range of 1-32
    {
        layersOnSkidInput.classList.add("is-invalid");
        attachChildContent(layersOnSkidErrorUl, "li", "textContent", "value must within 1-32");
        errors++;
    }

    if (data.layerQty > data.total) //Check if layer quantity is greater than total quantity
    {
        totalQtyInput.classList.add("is-invalid");
        attachChildContent(totalQtyErrorUl, "li", "textContent", "total can't be less than layer quantity")
        errors++;
    }
        
    if (data.liftQty > data.total) //Check if lift quantity is greater than total quantity
    {
        liftQtyErrorUl.classList.add("is-valid");
        attachChildContent(liftQtyErrorUl, "li", "textContent", "value can't be greater than total");
        errors++;
    }

    if (!liftQtyInput.value && (liftsInLayerInput.value || layersOnSkidInput.value)) //Check if lift quantity input is empty and lifts in layer or layers on skid input is not empty
    {
        attachChildContent(liftQtyErrorUl, "li", "textContent", "value can't be empty if any inputs below are not empty");
        liftQtyInput.classList.add("is-invalid");
        errors++;       
    }

    if (!liftsInLayerInput.value && layersOnSkidInput.value) //Check if lifts in layer input is empty and layers on skid input is not empty
    {
        attachChildContent(liftsInLayerErrorUl, "li", "textContent", "value can't be empty if input below is not empty");
        liftsInLayerInput.classList.add("is-invalid");
        errors++;        
    }
    
    //Return false if there are any errors, true if there are no errors
    if (errors > 0)
        return false;

    return true;
}


function getElementByType<T>(name : string) : T //Get an element by its ID and cast it to the specified type
{
    return document.getElementById(name) as T;
}

//Create a child element with the specified tag and content, and append it to the parent element
function attachChildContent(parentElement: HTMLElement, childTag: string, assignmentType: "textContent" | "innerHTML", content: string) : HTMLElement
{
    let tag = document.createElement(childTag);

    if (assignmentType == "textContent")
        tag.textContent = content;
    else 
        tag.innerHTML = content;
    
    parentElement.appendChild(tag);
    return tag;
}


function AddDataToTable(data: CalculationData) {  //Add the calculated data to the table and display it to the user

    if (tbody.rows.length > 0)  //If there are any rows in the table, delete the first row to clear previous data
        tbody.deleteRow(0);

    // Show the table to the user
    getElementByType<HTMLElement>("calcDisplaySection").style.display = "block";

    // Create a new row in the table and append it to the tbody
    let tr = document.createElement("tr");
    tbody.appendChild(tr);

    // Create the pluralized names for the data to display to the user
    let fullSkidsNamePlural: string = (data.fullSkids === 1) ? "Skid" : "Skids";
    let layersNamePlural: string = (data.leftoverLayers === 1) ? "Layer": "Layers";
    let liftsNamePlural: string = (data.leftoverLifts === 1) ? "Lift" : "Lifts";
    let booksNamePlural: string = (data.leftoverBooks === 1) ? "Book" : "Books"; 

    // Create the HTML for the quick info section to display to the user
    let coreInfo: string = `<div class='quickInfo'>
                                <div class="quickInfoElement" id="fullSkidsli">${data.fullSkids} ${fullSkidsNamePlural}</div>
                                <div class="quickInfoElement" id="leftoverLayersli">${data.leftoverLayers} ${layersNamePlural}</div>
                                <div class="quickInfoElement" id="leftoverLiftsli">${data.leftoverLifts} ${liftsNamePlural}</div>
                                <div class="quickInfoElement" id="leftoverBooksli">${data.leftoverBooks} ${booksNamePlural}</div>
                            </div>`;


    // Add the data to the table row and display it to the user
    attachChildContent(tr, "td", "innerHTML", coreInfo);
    attachChildContent(tr, "td", "textContent", data.liftQty.toString());
    attachChildContent(tr, "td", "textContent", data.liftsInLayer.toString());
    attachChildContent(tr, "td", "textContent", data.layerQty.toString());
    attachChildContent(tr, "td", "textContent", data.layersOnSkid.toString());
    attachChildContent(tr, "td", "textContent", data.fullSkidQty.toString());
    attachChildContent(tr, "td", "textContent", data.fullSkids.toString());
    attachChildContent(tr, "td", "textContent", data.qtyInFullSkids.toString());
    attachChildContent(tr, "td", "textContent", data.partialSkidQty.toString());
    attachChildContent(tr, "td", "textContent", data.total.toString());

    // Hide the elements in the quick info section if their values are 0
    if (data.fullSkids === 0)
        getElementByType<HTMLElement>("fullSkidsli").style.display = "none";
    
    if (data.leftoverLayers === 0)
        getElementByType<HTMLElement>("leftoverLayersli").style.display = "none";

    if (data.leftoverLifts === 0)
        getElementByType<HTMLElement>("leftoverLiftsli").style.display = "none";

    if (data.leftoverBooks === 0)
        getElementByType<HTMLElement>("leftoverBooksli").style.display = "none";
}

function CalculateData() : CalculationData //Calculate the data based on user input and return it as a CalculationData object
{
    //This is the mathematical formula for converting the total into the number of full skids, leftover layers, leftover lifts, and leftover books based on the user input for lift quantity, lifts in layer, and layers on skid
    let totalQtyValue = getElementByType<HTMLInputElement>("totalQty").value;

    let totalQty : number = Number(totalQtyValue);
    let liftQty : number = Number(getElementByType<HTMLInputElement>("liftQty").value);
    let liftsInLayer : number = Number(getElementByType<HTMLInputElement>("liftsInLayer").value);
    let layersOnSkid : number = Number(getElementByType<HTMLInputElement>("layersOnSkid").value);

    let layerQty: number = liftQty * liftsInLayer;
    let fullSkidQty: number = layerQty * layersOnSkid;

    let fullSkids: number = (fullSkidQty > 0) ? Math.floor(totalQty / fullSkidQty) : 0;

    let qtyInFullSkids: number = fullSkids * fullSkidQty;
    let qtyInPartialSkid: number = totalQty - qtyInFullSkids;

    let leftoverLayers: number = (layerQty > 0) ? Math.floor(qtyInPartialSkid / layerQty) : 0;
    let partialLayerQtyOnPartialSkid: number = qtyInPartialSkid - (leftoverLayers * layerQty);

    let leftoverLifts: number = (liftQty > 0) ? Math.floor(partialLayerQtyOnPartialSkid / liftQty) : 0;

    let leftoverBooks: number = partialLayerQtyOnPartialSkid - (liftQty * leftoverLifts);
    
    let data: CalculationData = {
        total: totalQty, 
        fullSkids: fullSkids, 
        leftoverLayers: leftoverLayers, 
        leftoverLifts: leftoverLifts,
        leftoverBooks: leftoverBooks,
        liftQty: liftQty,
        liftsInLayer: liftsInLayer,
        layerQty: layerQty,
        layersOnSkid: layersOnSkid,
        fullSkidQty: fullSkidQty,
        qtyInFullSkids: qtyInFullSkids,
        partialSkidQty: qtyInPartialSkid 
    };
    
    return data;
}



