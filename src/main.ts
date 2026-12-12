const calcForm: HTMLFormElement = getElementByType<HTMLFormElement>("calcForm");
const calcDataBtn: HTMLButtonElement = getElementByType<HTMLButtonElement>("calcDataBtn");
const calcClearBtn: HTMLButtonElement = getElementByType<HTMLButtonElement>("calcClearBtn")
const tbody: HTMLTableElement = getElementByType<HTMLTableElement>("dataTableBody");
const calcDisplayTable: HTMLElement = getElementByType<HTMLElement>("calcDisplayTable");

const totalQtyInput: HTMLInputElement = getElementByType<HTMLInputElement>("totalQty");
const stackQtyInput: HTMLInputElement = getElementByType<HTMLInputElement>("stackQty");
const stacksInLayerInput: HTMLInputElement = getElementByType<HTMLInputElement>("stacksInLayer");
const layersOnPalletInput: HTMLInputElement = getElementByType<HTMLInputElement>("layersOnPallet");

interface CalculationData //Define the structure of the data that will be calculated and displayed to the user
{
    total: number;
    fullPallets: number;
    leftoverLayers: number;
    leftoverStacks: number;
    leftoverBooks: number;
    stackQty: number;
    stacksInLayer: number;
    layerQty: number;
    layersOnPallet: number;
    fullPalletQty: number;
    qtyInFullPallets: number;
    partialPalletQty: number;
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
let stackQtyErrorUl = getElementByType<HTMLUListElement>("stackQtyErrors");
let stacksInLayerErrorUl = getElementByType<HTMLUListElement>("stacksInLayerErrors");
let layersOnPalletErrorUl = getElementByType<HTMLUListElement>("layersOnPalletErrors");

function ClearCalcInputErrors(): void  //Clear any previous errors before validating new input
{
    totalQtyErrorUl.innerHTML = "";
    stackQtyErrorUl.innerHTML = "";
    stacksInLayerErrorUl.innerHTML = "";
    layersOnPalletErrorUl.innerHTML = "";

    totalQtyInput.classList.remove("is-invalid");
    stackQtyInput.classList.remove("is-invalid");
    stacksInLayerInput.classList.remove("is-invalid");
    layersOnPalletInput.classList.remove("is-invalid");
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
        
    if (layersOnPalletInput.value && (data.layersOnPallet > 32 || data.layersOnPallet < 1)) //Check if layers on pallet input is within the range of 1-32
    {
        layersOnPalletInput.classList.add("is-invalid");
        attachChildContent(layersOnPalletErrorUl, "li", "textContent", "value must within 1-32");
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

    if (!stackQtyInput.value && (stacksInLayerInput.value || layersOnPalletInput.value)) //Check if stack quantity input is empty and stacks in layer or layers on pallet input is not empty
    {
        attachChildContent(stackQtyErrorUl, "li", "textContent", "value can't be empty if any inputs below are not empty");
        stackQtyInput.classList.add("is-invalid");
        errors++;       
    }

    if (!stacksInLayerInput.value && layersOnPalletInput.value) //Check if stacks in layer input is empty and layers on pallet input is not empty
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
    let fullPalletsNamePlural: string = (data.fullPallets === 1) ? "Pallet" : "Pallets";
    let layersNamePlural: string = (data.leftoverLayers === 1) ? "Layer": "Layers";
    let stacksNamePlural: string = (data.leftoverStacks === 1) ? "Stack" : "Stacks";
    let booksNamePlural: string = (data.leftoverBooks === 1) ? "Unit" : "Units"; 

    // Create the HTML for the quick info section to display to the user
    let coreInfo: string = `<div class='quickInfo'>
                                <div class="quickInfoElement" id="fullPalletsli">${data.fullPallets} ${fullPalletsNamePlural}</div>
                                <div class="quickInfoElement" id="leftoverLayersli">${data.leftoverLayers} ${layersNamePlural}</div>
                                <div class="quickInfoElement" id="leftoverStacksli">${data.leftoverStacks} ${stacksNamePlural}</div>
                                <div class="quickInfoElement" id="leftoverBooksli">${data.leftoverBooks} ${booksNamePlural}</div>
                            </div>`;


    // Add the data to the table row and display it to the user
    attachChildContent(tr, "td", "innerHTML", coreInfo);
    attachChildContent(tr, "td", "textContent", data.stackQty.toString());
    attachChildContent(tr, "td", "textContent", data.stacksInLayer.toString());
    attachChildContent(tr, "td", "textContent", data.layerQty.toString());
    attachChildContent(tr, "td", "textContent", data.layersOnPallet.toString());
    attachChildContent(tr, "td", "textContent", data.fullPalletQty.toString());
    attachChildContent(tr, "td", "textContent", data.fullPallets.toString());
    attachChildContent(tr, "td", "textContent", data.qtyInFullPallets.toString());
    attachChildContent(tr, "td", "textContent", data.partialPalletQty.toString());
    attachChildContent(tr, "td", "textContent", data.total.toString());

    // Hide the elements in the quick info section if their values are 0
    if (data.fullPallets === 0)
        getElementByType<HTMLElement>("fullPalletsli").style.display = "none";
    
    if (data.leftoverLayers === 0)
        getElementByType<HTMLElement>("leftoverLayersli").style.display = "none";

    if (data.leftoverStacks === 0)
        getElementByType<HTMLElement>("leftoverStacksli").style.display = "none";

    if (data.leftoverBooks === 0)
        getElementByType<HTMLElement>("leftoverBooksli").style.display = "none";
}

function CalculateData() : CalculationData //Calculate the data based on user input and return it as a CalculationData object
{
    //This is the mathematical formula for converting the total into the number of full pallets, leftover layers, leftover stacks, and leftover books based on the user input for stack quantity, stacks in layer, and layers on pallet
    let totalQtyValue = getElementByType<HTMLInputElement>("totalQty").value;

    let totalQty : number = Number(totalQtyValue);
    let stackQty : number = Number(getElementByType<HTMLInputElement>("stackQty").value);
    let stacksInLayer : number = Number(getElementByType<HTMLInputElement>("stacksInLayer").value);
    let layersOnPallet : number = Number(getElementByType<HTMLInputElement>("layersOnPallet").value);

    let layerQty: number = stackQty * stacksInLayer;
    let fullPalletQty: number = layerQty * layersOnPallet;

    let fullPallets: number = (fullPalletQty > 0) ? Math.floor(totalQty / fullPalletQty) : 0;

    let qtyInFullPallets: number = fullPallets * fullPalletQty;
    let qtyInPartialPallet: number = totalQty - qtyInFullPallets;

    let leftoverLayers: number = (layerQty > 0) ? Math.floor(qtyInPartialPallet / layerQty) : 0;
    let partialLayerQtyOnPartialPallet: number = qtyInPartialPallet - (leftoverLayers * layerQty);

    let leftoverStacks: number = (stackQty > 0) ? Math.floor(partialLayerQtyOnPartialPallet / stackQty) : 0;

    let leftoverBooks: number = partialLayerQtyOnPartialPallet - (stackQty * leftoverStacks);
    
    let data: CalculationData = {
        total: totalQty, 
        fullPallets: fullPallets, 
        leftoverLayers: leftoverLayers, 
        leftoverStacks: leftoverStacks,
        leftoverBooks: leftoverBooks,
        stackQty: stackQty,
        stacksInLayer: stacksInLayer,
        layerQty: layerQty,
        layersOnPallet: layersOnPallet,
        fullPalletQty: fullPalletQty,
        qtyInFullPallets: qtyInFullPallets,
        partialPalletQty: qtyInPartialPallet 
    };
    
    return data;
}



