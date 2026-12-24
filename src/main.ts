import { CalculationLogic } from "./calculate.ts"
import { getElementByType } from "./utility-functions.ts"

export enum CalcType
{
    QuickCalc = "quickCalc",
    JobCalc = "jobCalc"
}

let url: URL = new URL(window.location.href);
let calcTypeFromParams: string | null = url.searchParams.get("calcType");
// let currentJobNameFromParams: string | null = fullUrl.searchParams.get("jobName");
// let currentJobNumberFromParams: string | null = fullUrl.searchParams.get("jobNumber");

let quickCalcBtn: HTMLButtonElement | undefined = getElementByType<HTMLButtonElement>("quickCalcBtn");
let jobCalcBtn: HTMLButtonElement | undefined = getElementByType< HTMLButtonElement>("jobCalcBtn");

let btns: HTMLButtonElement[] = [quickCalcBtn, jobCalcBtn];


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

window.addEventListener('load', e => {
    e.preventDefault();

    if (calcTypeFromParams === CalcType.QuickCalc || calcTypeFromParams === null)
    {
        if (!quickCalcBtn?.classList.contains("active"))
            quickCalcBtn?.classList.add("active");

        if (jobCalcBtn?.classList.contains("active"))
            jobCalcBtn?.classList.remove("active");


    } else if (calcTypeFromParams === CalcType.JobCalc)
    {
        if (!jobCalcBtn?.classList.contains("active"))
            jobCalcBtn?.classList.add("active");

        if (quickCalcBtn?.classList.contains("active"))
            quickCalcBtn?.classList.remove("active");   
        
        
    }


});

let calcInputSection: HTMLElement = getElementByType<HTMLElement>("calcInputSection");
let jobsSection: HTMLElement = getElementByType<HTMLElement>("jobsSection");
if (calcTypeFromParams === CalcType.JobCalc)
{
    jobsSection.style.display = "block";
    calcInputSection.style.display = "none";

} else {
    jobsSection.style.display = "none";
}

let addJobBtn: HTMLButtonElement = getElementByType<HTMLButtonElement>("addJobBtn");

let jobsFormSection: HTMLElement = getElementByType<HTMLElement>("jobsFormSection");
addJobBtn.addEventListener('click', e => {
    e.preventDefault();
    jobsFormSection.style.display = "block";
    
})

function getCalcType() : CalcType
{
    if (calcTypeFromParams !== null)
        return calcTypeFromParams as CalcType;
    

    return CalcType.QuickCalc;
}


CalculationLogic(getCalcType());

