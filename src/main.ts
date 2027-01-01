import { CalculationLogic } from "./calculate.ts";
import { getElementByType } from "./utility-functions.ts";
import { JobManagement, selectedJob } from "./job-management.ts";
import { ReadCalcRowsFromJob, calcDisplayTable } from "./calc-table-management.ts";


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
let btns: HTMLButtonElement[] = [quickCalcBtn, jobCalcBtn];
const calcIdInputSection: HTMLInputElement = getElementByType<HTMLInputElement>("calcIdInputSection");
export const calcSection: HTMLElement = getElementByType<HTMLElement>("calcSection");
let jobNameHeaderTable: HTMLElement = getElementByType<HTMLElement>("jobNameHeaderTable");
let jobNumberHeaderTable: HTMLElement = getElementByType<HTMLElement>("jobNumberHeaderTable");
let jobHeadersTable: HTMLElement = getElementByType<HTMLElement>("jobHeadersTable");
let showCalcInputBtn: HTMLButtonElement = getElementByType<HTMLButtonElement>("showCalcInputBtn");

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
         
        if (url.searchParams.has("job"))
        {
            url.searchParams.delete("job");
            window.location.href = url.href;
        }

    });
} 

export let calcInputSection: HTMLElement = getElementByType<HTMLElement>("calcInputSection");
let jobsSection: HTMLElement = getElementByType<HTMLElement>("jobsSection");
let outputRowHeader: HTMLTableRowElement = getElementByType<HTMLTableRowElement>("outputRowHeader");

if (getCalcType() === CalcType.JobCalc)
{

    
    jobsSection.style.display = "block";

    jobCalcBtn?.classList.add("active");
    quickCalcBtn?.classList.remove("active");  

    JobManagement();
    if (selectedJob !== null)
    {
        if (selectedJob.calculations.length > 0)
            calcInputSection.style.display = "none";
        else 
            calcInputSection.style.display = "block";


        calcDisplayTable.style.display = "none";
        jobHeadersTable.style.display = "block";
        jobNameHeaderTable.textContent = selectedJob.jobName;
        jobNumberHeaderTable.textContent = selectedJob.jobNumber.toString();

        showCalcInputBtn.classList.add("d-inline");


        ReadCalcRowsFromJob();
    } else {
        calcSection.style.display = "none";
    }

} else if (getCalcType() === CalcType.QuickCalc) {
    calcInputSection.style.display = "block";

   // showCalcInputBtn.classList.add("d-none");
   // calcSection.style.display = "none";

    jobHeadersTable.style.display = "none";
    quickCalcBtn?.classList.add("active");
    jobCalcBtn?.classList.remove("active");
    calcDisplayTable.style.display = "none";

    outputRowHeader.deleteCell(0);
    calcIdInputSection.style.display = "none";
}

function getCalcType() : CalcType
{
    if (calcTypeFromParams !== null)
        return calcTypeFromParams as CalcType;
    

    return CalcType.QuickCalc;
}

 CalculationLogic(getCalcType());




