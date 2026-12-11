const calcForm: HTMLFormElement = getElementByType<HTMLFormElement>("calcForm");
const calcDataBtn: HTMLButtonElement = getElementByType<HTMLButtonElement>("calcDataBtn");
const calcClearBtn: HTMLButtonElement = getElementByType<HTMLButtonElement>("calcClearBtn")
const tbody: HTMLTableElement = getElementByType<HTMLTableElement>("dataTableBody");

let totalQtyInput = getElementByType<HTMLInputElement>("totalQty");
let liftQtyInput = getElementByType<HTMLInputElement>("liftQty");
let liftsInLayerInput = getElementByType<HTMLInputElement>("liftsInLayer");
let layersOnSkidInput = getElementByType<HTMLInputElement>("layersOnSkid");


//const essentialInputList: HTMLInputElement[] = [totalQtyInput, liftQtyInput, liftsInLayerInput, layersOnSkidInput];



interface CalculationData
{
    total: number;
        //Core Info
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



calcDataBtn.addEventListener('click', e => {
    e.preventDefault() 
    ClearCalcInputErrors();

    //StackAccessInputData();
    if (!AnyCalcInputEmpty())
    {
        let calculationData: CalculationData = CalculateData();
        
        if (ValidateCalcData(calculationData))
        {
            AddDataToTable(calculationData);
            window.scrollTo({
                top: document.body.scrollHeight,
                behavior: 'smooth' // optional: 'auto' for instant scroll
            });
        }
        else
            getElementByType<HTMLElement>("calcDisplaySection").style.display = "none";
    }

        

});

calcClearBtn.addEventListener('click', e => {
    e.preventDefault();
    calcForm.reset();
    getElementByType<HTMLElement>("calcDisplaySection").style.display = "none";
    ClearCalcInputErrors();

});

let totalQtyErrorUl = getElementByType<HTMLUListElement>("totalQtyErrors");
let liftQtyErrorUl = getElementByType<HTMLUListElement>("liftQtyErrors");
let liftsInLayerErrorUl = getElementByType<HTMLUListElement>("liftsInLayerErrors");
let layersOnSkidErrorUl = getElementByType<HTMLUListElement>("layersOnSkidErrors");



function ClearCalcInputErrors(): void 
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

function AnyCalcInputEmpty(): boolean 
{

    let errors: number = 0;
    let emptyErrorMessage: string = "Value must not be empty";

    if (!totalQtyInput.value )
    {
        errors++;
        totalQtyInput.classList.add("is-invalid");
        attachChildContent(totalQtyErrorUl, "li", "textContent", emptyErrorMessage);
    }

    // if (!liftQtyInput.value)
    // {
    //     errors++;
    //     liftQtyInput.classList.add("is-invalid");
    //     attachChildContent(liftQtyErrorUl, "li", "textContent", emptyErrorMessage);
    // }

    // if (!liftsInLayerInput.value)
    // {
    //     errors++;
    //     liftsInLayerInput.classList.add("is-invalid");
    //     attachChildContent(liftsInLayerErrorUl, "li", "textContent", emptyErrorMessage);
    // }

    // if (!layersOnSkidInput.value)
    // {
    //     errors++;
    //     layersOnSkidInput.classList.add("is-invalid");
    //     attachChildContent(layersOnSkidErrorUl, "li", "textContent", emptyErrorMessage);
    // }

    if (errors > 0)
        return true; 

    return false;
}

function ValidateCalcData(data: CalculationData): boolean 
{
    let errors: number = 0;

    if (data.total < 100 || data.total > 1000000)
    {
        attachChildContent(totalQtyErrorUl, "li", "textContent", "value must be within 100-1,000,000");
        totalQtyInput.classList.add("is-invalid");
        errors++;
    }

    if (liftQtyInput.value && (data.liftQty > 200 || data.liftQty < 1))
    {
        attachChildContent(liftQtyErrorUl, "li", "textContent", "value must be within 1-200");
        liftQtyInput.classList.add("is-invalid");
        errors++;
    }
        
    if (liftsInLayerInput.value && (data.liftsInLayer < 6 || data.liftsInLayer > 64))
    {
        liftsInLayerInput.classList.add("is-invalid");
        attachChildContent(liftsInLayerErrorUl, "li", "textContent", "value must be within 6-64");
        errors++
    }
        
    if (layersOnSkidInput.value && (data.layersOnSkid > 32 || data.layersOnSkid < 1))
    {
        layersOnSkidInput.classList.add("is-invalid");
        attachChildContent(layersOnSkidErrorUl, "li", "textContent", "value must within 1-32");
        errors++;
    }

    if (data.layerQty > data.total)
    {
        totalQtyInput.classList.add("is-invalid");
        attachChildContent(totalQtyErrorUl, "li", "textContent", "total can't be less than layer quantity")
        errors++;
    }
        
    if (data.liftQty > data.total)
    {
        liftQtyErrorUl.classList.add("is-valid");
        attachChildContent(liftQtyErrorUl, "li", "textContent", "value can't be greater than total");
        errors++;
    }

    if (!liftQtyInput.value && (liftsInLayerInput.value || layersOnSkidInput.value))
    {
        attachChildContent(liftQtyErrorUl, "li", "textContent", "value can't be empty if any inputs below are not empty");
        liftQtyInput.classList.add("is-invalid");
        errors++;       
    }

    if (!liftsInLayerInput.value && layersOnSkidInput.value)
    {
        liftsInLayerInput.classList.add("is-invalid");
        attachChildContent(liftsInLayerErrorUl, "li", "textContent", "value can't be empty if input below is not empty");
        errors++        
    }
    
    if (errors > 0)
        return false;

    return true;
}


function getElementByType<T>(name : string) : T 
{
    return document.getElementById(name) as T;
}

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

function AddDataToTable(data: CalculationData) {

    if (tbody.rows.length > 0)
        tbody.deleteRow(0);

    getElementByType<HTMLElement>("calcDisplaySection").style.display = "block";

    let tr = document.createElement("tr");
    tbody.appendChild(tr);

    
    let fullSkidsNamePlural: string = (data.fullSkids === 1) ? "Skid" : "Skids";
    let layersNamePlural: string = (data.leftoverLayers === 1) ? "Layer": "Layers";
    let liftsNamePlural: string = (data.leftoverLifts === 1) ? "Lift" : "Lifts";
    let booksNamePlural: string = (data.leftoverBooks === 1) ? "Book" : "Books"; 

    let coreInfo: string = `<div class='quickInfo'>
                                <div class="quickInfoElement" id="fullSkidsli">${data.fullSkids} ${fullSkidsNamePlural}</div>
                                <div class="quickInfoElement" id="leftoverLayersli">${data.leftoverLayers} ${layersNamePlural}</div>
                                <div class="quickInfoElement" id="leftoverLiftsli">${data.leftoverLifts} ${liftsNamePlural}</div>
                                <div class="quickInfoElement" id="leftoverBooksli">${data.leftoverBooks} ${booksNamePlural}</div>
                            </div>`;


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

    if (data.fullSkids === 0)
        getElementByType<HTMLElement>("fullSkidsli").style.display = "none";
    
    if (data.leftoverLayers === 0)
        getElementByType<HTMLElement>("leftoverLayersli").style.display = "none";

    if (data.leftoverLifts === 0)
        getElementByType<HTMLElement>("leftoverLiftsli").style.display = "none";

    if (data.leftoverBooks === 0)
        getElementByType<HTMLElement>("leftoverBooksli").style.display = "none";
    
}



function CalculateData() : CalculationData
{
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



