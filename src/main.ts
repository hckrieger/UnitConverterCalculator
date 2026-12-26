import { CalculationLogic } from "./calculate.ts";
import { getElementByType } from "./utility-functions.ts";
import { JobManagement } from "./job-management.ts";

export enum CalcType
{
    QuickCalc = "quickCalc",
    JobCalc = "jobCalc"
}

export let url: URL = new URL(window.location.href);
let calcTypeFromParams: string | null = url.searchParams.get("calcType");
// let currentJobNameFromParams: string | null = fullUrl.searchParams.get("jobName");
// let currentJobNumberFromParams: string | null = fullUrl.searchParams.get("jobNumber");

let quickCalcBtn: HTMLButtonElement | undefined = getElementByType<HTMLButtonElement>("quickCalcBtn");
let jobCalcBtn: HTMLButtonElement | undefined = getElementByType< HTMLButtonElement>("jobCalcBtn");
//let calcTable: HTMLTableElement | undefined = getElementByType<HTMLTableElement>("calcTable");
let btns: HTMLButtonElement[] = [quickCalcBtn, jobCalcBtn];
const calcIdSection: HTMLInputElement = getElementByType<HTMLInputElement>("calcIdSection");

for (let i = 0; i < btns.length; i++)
{
    CalcModeSelect(btns[i]);
}

function CalcModeSelect(selectedBtn: HTMLButtonElement | undefined)
{
    selectedBtn?.addEventListener('click', e => {
        e.preventDefault();

        let calcType: CalcType = (selectedBtn === quickCalcBtn) ? CalcType.QuickCalc : CalcType.JobCalc;

         url.searchParams.set("calcType", calcType);
         window.location.href = url.href;

    });
} 

export let calcInputSection: HTMLElement = getElementByType<HTMLElement>("calcInputSection");
let jobsSection: HTMLElement = getElementByType<HTMLElement>("jobsSection");
let outputRowHeader: HTMLTableRowElement = getElementByType<HTMLTableRowElement>("outputRowHeader");

if (getCalcType() === CalcType.JobCalc)
{
    jobsSection.style.display = "block";
    if (!jobCalcBtn?.classList.contains("active"))
        jobCalcBtn?.classList.add("active");

    if (quickCalcBtn?.classList.contains("active"))
        quickCalcBtn?.classList.remove("active");  
    
    JobManagement();

    calcInputSection.style.display = url.searchParams.has("job") ? "block" : "none";

} else if (getCalcType() === CalcType.QuickCalc) {
    jobsSection.style.display = "none";
   
    if (!quickCalcBtn?.classList.contains("active"))
        quickCalcBtn?.classList.add("active");

    if (jobCalcBtn?.classList.contains("active"))
        jobCalcBtn?.classList.remove("active");

    if (url.searchParams.has("job"))
    {
        url.searchParams.delete("job");
        window.location.href = url.href;
    }

    outputRowHeader.deleteCell(0);
    outputRowHeader.deleteCell(1);
    calcIdSection.style.display = "none";
}

function getCalcType() : CalcType
{
    if (calcTypeFromParams !== null)
        return calcTypeFromParams as CalcType;
    

    return CalcType.QuickCalc;
}

 CalculationLogic(getCalcType());




