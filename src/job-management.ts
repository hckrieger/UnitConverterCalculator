import { getElementByType, attachChildContent } from "./utility-functions";
import type { CalculationData, JobData } from "./data-interfaces.ts";
import { getItem, setItem } from "./utility-functions";
import { url, calcInputSection } from "./main.ts";
import { calcDisplaySection } from "./calc-table-management.ts";

let addJobBtn: HTMLButtonElement = getElementByType<HTMLButtonElement>("addJobBtn");
let showJobFormBtn: HTMLButtonElement = getElementByType<HTMLButtonElement>("showJobFormBtn")
let jobsFormSection: HTMLElement = getElementByType<HTMLElement>("jobsFormSection");

let jobForm: HTMLFormElement = getElementByType<HTMLFormElement>("jobForm");
let jobNameInput: HTMLInputElement = getElementByType<HTMLInputElement>("jobNameInput");
let jobNumberInput: HTMLInputElement = getElementByType<HTMLInputElement>("jobNumberInput");

let jobsList: HTMLUListElement = getElementByType<HTMLUListElement>("jobsList");
let jobsListDisplay: HTMLElement = getElementByType<HTMLElement>("jobsListDisplay");

export let selectedJob: JobData | null = null;

export let jobs: JobData[] = []; 

//localStorage.removeItem("jobData");

function showJobList(jobs: JobData[]): void
{
    jobForm.reset();

    if (jobs.length > 0)
    {
        jobsListDisplay.style.display = "block";
        
        while (jobsList.firstChild) 
            jobsList.removeChild(jobsList.firstChild);
    
      
        for (let i = 0; i < jobs.length; i++)
        {
           
            const job: JobData = jobs[i] as JobData;
            
            const newURL: URL = new URL(url);
            newURL.searchParams.set("job", job.jobNumber.toString());
            
            const liHTML: string = `<a href='${newURL}'>${job.jobName} - ${job.jobNumber}</a>`;


            attachChildContent(jobsList, "li", "innerHTML", liHTML);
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
            
        calcInputSection.style.display = "none";
        calcDisplaySection.style.display = "none";
        
    });

    addJobBtn.addEventListener('click', e => {
        e.preventDefault();
        
        
        //Create job object, set it to the jobs array, and store it in local storage
        let job: JobData = { jobName: jobNameInput.value, jobNumber: Number(jobNumberInput.value), calculations: [] }
        jobs?.push(job);
        setItem<JobData[]>("jobData", jobs);

        //Set the job number as url parameter
        url.searchParams.set("job", job.jobNumber.toString());
        window.location.href = url.href;

    });


    selectedJob = jobs.find(j => j.jobNumber === Number(url.searchParams.get("job"))) ?? null;

  
}

export function LoadJobCalculationToStorage(data: CalculationData): void 
{
    selectedJob?.calculations.push(data);

    for (let j = 0; j < jobs.length; j++)
    {
        if (jobs[j]?.jobNumber === selectedJob?.jobNumber)
        {
            jobs[j] = selectedJob as JobData;
            setItem<JobData[]>("jobData", jobs);
            break;
        }
    }
}

