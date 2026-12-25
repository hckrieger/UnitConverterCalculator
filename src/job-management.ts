import { getElementByType, attachChildContent } from "./utility-functions";
import type { JobData } from "./data-interfaces.ts";
import { getItem, setItem } from "./utility-functions";

let addJobBtn: HTMLButtonElement = getElementByType<HTMLButtonElement>("addJobBtn");
let showJobFormBtn: HTMLButtonElement = getElementByType<HTMLButtonElement>("showJobFormBtn")
let jobsFormSection: HTMLElement = getElementByType<HTMLElement>("jobsFormSection");

let jobForm: HTMLFormElement = getElementByType<HTMLFormElement>("jobForm");
let jobNameInput: HTMLInputElement = getElementByType<HTMLInputElement>("jobNameInput");
let jobNumberInput: HTMLInputElement = getElementByType<HTMLInputElement>("jobNumberInput");

let jobsList: HTMLUListElement = getElementByType<HTMLUListElement>("jobsList");
let jobsListDisplay: HTMLElement = getElementByType<HTMLElement>("jobsListDisplay");

let jobs: JobData[] = []; 

//localStorage.removeItem("jobData");

function showJobList(jobs: JobData[]): void
{
    jobForm.reset();

    if (jobs.length > 0)
    {
        jobsListDisplay.style.display = "block";
      
        for (let i = 0; i < jobs.length; i++)
        {
            const job: JobData = jobs[i] as JobData;
            attachChildContent(jobsList, "li", "innerHTML", job.jobName);
        }
    } else {
        jobsListDisplay.style.display = "none";
    }
}

export function JobManagement(): void {

    jobs = getItem<JobData[] | null>("jobData") ?? [];

    showJobList(jobs);

    showJobFormBtn.addEventListener('click', e => {
        e.preventDefault();

        if (jobsFormSection.style.display === "none")
        {
            jobsFormSection.style.display = "block";
        }
        else if (jobsFormSection.style.display === "block")
        {
            jobsFormSection.style.display = "none";
        }
            
        
    });

    addJobBtn.addEventListener('click', e => {
        e.preventDefault();
        let job: JobData = { jobName: jobNameInput.value, jobNumber: Number(jobNumberInput.value), calculations: [] }
        jobs?.push(job);
        setItem<JobData[]>("jobData", jobs);
        
       
        showJobList(jobs);
    });



}




