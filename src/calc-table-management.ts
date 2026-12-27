import type { CalculationData } from "./data-interfaces";
import { CalcType } from "./main";
import { getElementByType, attachChildContent, removeChildrenFrom } from "./utility-functions";
import { selectedJob, showCalcInputBtn } from "./job-management";

const tbody: HTMLTableElement = getElementByType<HTMLTableElement>("dataTableBody");

export let calcDisplaySection: HTMLElement = getElementByType<HTMLElement>("calcDisplaySection")

function AddRow(data: CalculationData, calcType: CalcType, index: number): void 
{
        // Create a new row in the table and append it to the tbody
    let tr = document.createElement("tr");
    tbody.appendChild(tr);

    // Create the pluralized names for the data to display to the user
    let fullLoadsNamePlural: string = (data.fullLoads === 1) ? "Load" : "Loads";
    let layersNamePlural: string = (data.leftoverLayers === 1) ? "Layer": "Layers";
    let stacksNamePlural: string = (data.leftoverStacks === 1) ? "Stack" : "Stacks";

    // Create the HTML for the quick info section to display to the user
    let coreInfo: string = `<div class='quickInfo'>
                                <div class="quickInfoElement" id="fullLoadsli${index}">${data.fullLoads} ${fullLoadsNamePlural}</div>
                                <div class="quickInfoElement" id="leftoverLayersli${index}">${data.leftoverLayers} ${layersNamePlural}</div>
                                <div class="quickInfoElement" id="leftoverStacksli${index}">${data.leftoverStacks} ${stacksNamePlural}</div>
                                <div class="quickInfoElement" id="leftoverUnitsli${index}">${data.leftoverUnits} Odd</div>
                            </div>`;


    // Add the data to the table row and display it to the user
    if (calcType === CalcType.JobCalc)
    {
        attachChildContent(tr, "td", "textContent", data.id.toString())
    }
    
    attachChildContent(tr, "td", "innerHTML", coreInfo);
    attachChildContent(tr, "td", "textContent", data.total.toString());
    attachChildContent(tr, "td", "textContent", data.stackQty.toString());
    attachChildContent(tr, "td", "textContent", data.stacksInLayer.toString());
    attachChildContent(tr, "td", "textContent", data.layerQty.toString());
    attachChildContent(tr, "td", "textContent", data.layersOnLoad.toString());
    attachChildContent(tr, "td", "textContent", data.fullLoadQty.toString());
    attachChildContent(tr, "td", "textContent", data.fullLoads.toString());
    attachChildContent(tr, "td", "textContent", data.qtyInFullLoads.toString());
    attachChildContent(tr, "td", "textContent", data.partialLoadQty.toString());
    

        // Hide the elements in the quick info section if their values are 0
    if (data.fullLoads === 0)
        getElementByType<HTMLElement>(`fullLoadsli${index}`).style.display = "none";
    
    if (data.leftoverLayers === 0)
    {
        getElementByType<HTMLElement>(`leftoverLayersli${index}`).style.display = "none";
    }
        

    if (data.leftoverStacks === 0)
        getElementByType<HTMLElement>(`leftoverStacksli${index}`).style.display = "none";

    if (data.leftoverUnits === 0)
        getElementByType<HTMLElement>(`leftoverUnitsli${index}`).style.display = "none";
}

export function ReadCalcRowsFromJob(): void 
{
    calcDisplaySection.style.display = "block";
    removeChildrenFrom(tbody);
    if (selectedJob !== null)
    {
        if (selectedJob.calculations.length === 0)
            calcDisplaySection.style.display = "none";

        for (let c = 0; c < selectedJob.calculations.length; c++)
        {
            AddRow(selectedJob.calculations[c] as CalculationData, CalcType.JobCalc, c);
        }
    }
}

export function DisplayQuickCalc(data: CalculationData)
{
    calcDisplaySection.style.display = "block";
    showCalcInputBtn.style.display = "none";
    removeChildrenFrom(tbody);

    AddRow(data, CalcType.QuickCalc, 0);
    
}