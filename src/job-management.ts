import { getElementByType, attachChildContent, removeChildrenFrom, scrollDownFromTop, addUrlParam } from "./utility-functions";
import type { CalculationData, JobData } from "./data-interfaces.ts";
import { getItem, setItem, removeUrlParam, appendAlertToParent, removeAlertFromParent } from "./utility-functions";
import { url, calcInputSection, calcSection } from "./main.ts";
import { calcDisplayTable } from "./calc-table-management.ts";

let addJobBtn: HTMLButtonElement = getElementByType<HTMLButtonElement>("addJobBtn");
let showJobFormBtn: HTMLButtonElement = getElementByType<HTMLButtonElement>("showJobFormBtn")
let jobsFormSection: HTMLElement = getElementByType<HTMLElement>("jobsFormSection");

let jobForm: HTMLFormElement = getElementByType<HTMLFormElement>("jobForm");
let jobNameInput: HTMLInputElement = getElementByType<HTMLInputElement>("jobNameInput");
let jobNumberInput: HTMLInputElement = getElementByType<HTMLInputElement>("jobNumberInput");

let jobsList: HTMLElement = getElementByType<HTMLElement>("jobsList");
export let jobsListDisplay: HTMLElement = getElementByType<HTMLElement>("jobsListDisplay");

let jobNumberErrors: HTMLUListElement = getElementByType<HTMLUListElement>("jobNumberErrors");
let jobNameErrors: HTMLUListElement = getElementByType<HTMLUListElement>("jobNameErrors");

let jobNameHeaderTable: HTMLElement = getElementByType<HTMLElement>("jobNameHeaderTable");
let jobNumberHeaderTable: HTMLElement = getElementByType<HTMLElement>("jobNumberHeaderTable");
export let jobHeadersTable: HTMLElement = getElementByType<HTMLElement>("jobHeadersTable");

let deleteJobBtn: HTMLButtonElement = getElementByType<HTMLButtonElement>("deleteJobBtn");

export let showCalcInputBtn: HTMLElement = getElementByType<HTMLElement>("showCalcInputBtn");

export let selectedJob: JobData | null = null;

export let jobs: JobData[] = []; 

//localStorage.removeItem("jobData");

function showJobList(jobs: JobData[]): void
{
    jobForm.reset();

    let newURL: URL = new URL(window.location.href);
    if (jobs.length > 0)
    {
        jobsListDisplay.style.display = "block";
        
        removeChildrenFrom(jobsList);

        for (let i = 0; i < jobs.length; i++)
        {
           
            const job: JobData = jobs[i] as JobData;
            
            const linkURL: URL = new URL(url);
            linkURL.searchParams.set("job", job.jobNumber.toString());
            
            
            let a: HTMLElement = document.createElement("a");

            a.classList.add("list-group-item", "list-group-item-action");
            a.setAttribute("href", linkURL.href);
            a.textContent = `${job.jobName} - ${job.jobNumber}`;
            jobsList.appendChild(a);

            if (newURL.searchParams.get("job") === job.jobNumber.toString())
            {
                a.classList.add("active");

            } 

            //attachChildContent(jobsList, "li", "innerHTML", liHTML);
        }

        
    } 
}

export function setSelectedJob(job: JobData): void
{
    selectedJob = job;
    calcSection.style.display = "block";
    jobNameHeaderTable.textContent = job.jobName;
    jobNumberHeaderTable.textContent = job.jobNumber.toString();
    calcInputSection.style.display = "block";

    if (selectedJob.calculations.length > 0)
        calcDisplayTable.style.display = "block";
    else 
        calcDisplayTable.style.display = "none";
    addUrlParam("job", job.jobNumber.toString());
}

            // calcSection.style.display = "block";
            // calcInputSection.style.display = "block";
            // calcDisplayTable.style.display = "none";

export function JobManagement(): void {

    jobs = getItem<JobData[] | null>("jobData") ?? [];

    showJobList(jobs);

    showJobFormBtn.addEventListener('click', e => {
        e.preventDefault();
        
        removeUrlParam("job");
        calcSection.style.display = "none";
        for (let i = 0; i < jobsList.children.length; i++)
        {
            let jobItemClassList = jobsList.children.item(i)?.classList;
            if (jobItemClassList?.contains("active"))
                jobItemClassList?.remove("active");
        }
        
        removeAlertFromParent(jobsListDisplay);
        removeAlertFromParent(jobHeadersTable);
        //Toggle the job form when clicking button
        if (jobsFormSection.style.display === "none")
            jobsFormSection.style.display = "block";
        else if (jobsFormSection.style.display === "block")
            jobsFormSection.style.display = "none";


        calcInputSection.style.display = "none";
      //  calcDisplaySection.style.display = "none";
        
    });

    addJobBtn.addEventListener('click', e => {
        e.preventDefault();
        
        
        //Create job object, set it to the jobs array, and store it in local storage
        let job: JobData = { jobName: jobNameInput.value, jobNumber: Number(jobNumberInput.value), calculations: [] }
        if (ValidateJobForm(job)) {
            jobs?.push(job);
            setItem<JobData[]>("jobData", jobs);

            //Set the job number as url parameter
           // addUrlParam("job", job.jobNumber.toString());
            
            appendAlertToParent(jobsListDisplay, "success",  `${job?.jobName} - ${job?.jobNumber} successfully added`);
            jobsFormSection.style.display = "none";

            setSelectedJob(job);
            // calcSection.style.display = "block";
            // calcInputSection.style.display = "block";
            // calcDisplayTable.style.display = "none";
            showJobList(jobs);
            
        }


    });

    showCalcInputBtn.addEventListener('click', e => {
        e.preventDefault();

        removeAlertFromParent(jobsListDisplay);
        removeAlertFromParent(jobHeadersTable);

        if (calcInputSection.style.display === "none")
            calcInputSection.style.display = "block";
        else if (calcInputSection.style.display === "block")
            calcInputSection.style.display = "none";

        scrollDownFromTop(calcInputSection.offsetTop);
    });


    deleteJobBtn.addEventListener('click', e => {
        e.preventDefault();

        
        let startintIndex: number = 0;
        for (let i = 0; i < jobs.length; i++)
        {
            if (jobs[i]?.jobNumber === selectedJob?.jobNumber)
            {
                startintIndex = i;
            }
        }

        jobs.splice(startintIndex, 1);

        setItem<JobData[]>("jobData", jobs);

        

        // let alertDiv: HTMLElement = document.createElement("div");
        // alertDiv.classList.add("alert", "alert-danger", "mt-2");
        // alertDiv.setAttribute("role", "alert");
        // alertDiv.textContent = `${selectedJob?.jobName} - ${selectedJob?.jobNumber} successfully deleted`;
        // jobsListDisplay.appendChild(alertDiv);

        appendAlertToParent(jobsListDisplay, "danger", `${selectedJob?.jobName} - ${selectedJob?.jobNumber} successfully deleted`);

        removeUrlParam("job");
        // let newUrl: URL = new URL(window.location.href);
        
        showJobList(jobs);
        // window.location.href = newUrl.href;
        calcSection.style.display = "none";
        
    })

    selectedJob = jobs.find(j => j.jobNumber === Number(url.searchParams.get("job"))) ?? null;

    if (selectedJob !== null)
        setSelectedJob(selectedJob);
    
  
}
 


function ValidateJobForm(job: JobData): boolean
{
    let errors: number = 0;

        removeChildrenFrom(jobNameErrors);
        removeChildrenFrom(jobNumberErrors);
        jobNameInput.classList.remove("is-invalid");
        jobNumberInput.classList.remove("is-invalid");
    
    if (jobs.find(j => j.jobNumber === job.jobNumber))
    {
        jobNumberInput.classList.add("is-invalid");
        errors++;
        attachChildContent(jobNumberErrors, "li", "textContent", `job of number '${job.jobNumber}' already exists`);
    }

    if (!jobNumberInput.value)
    {   
        jobNumberInput.classList.add("is-invalid");
        errors++;
        attachChildContent(jobNumberErrors, "li", "textContent", "value cannot be empty");
    }

    if (jobs.find(j => j.jobName === job.jobName))
    {
        jobNameInput.classList.add("is-invalid");
        errors++;
        attachChildContent(jobNameErrors, "li", "textContent", `job with job name '${job.jobName}' already exists`);
    }

    if (!jobNameInput.value)
    {
        jobNameInput.classList.add("is-invalid");
        errors++;
        attachChildContent(jobNameErrors, "li", "textContent", "value cannot be empty");
    }

    if (errors > 0)
        return false;

    return true;
}

export function LoadJobCalculationToStorage(data: CalculationData): void 
{
    selectedJob?.calculations.push(data);

    for (let j = 0; j < jobs.length; j++)
    {
        if (jobs[j]?.jobNumber === selectedJob?.jobNumber)
        {
            setItem<JobData[]>("jobData", jobs);
            break;
        }
    }
}

