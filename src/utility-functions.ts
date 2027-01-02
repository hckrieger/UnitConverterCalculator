export function getElementByType<T>(name : string) : T //Get an element by its ID and cast it to the specified type
{
    return document.getElementById(name) as T;
}

//Create a child element with the specified tag and content, and append it to the parent element
export function attachChildContent(parentElement: HTMLElement, childTag: string, assignmentType: "textContent" | "innerHTML", content: string) : HTMLElement
{
    let tag = document.createElement(childTag);

    if (assignmentType == "textContent")
        tag.textContent = content;
    else 
        tag.innerHTML = content;
    
    parentElement.appendChild(tag);
    return tag;
}

//Webpage demonstrating setItem and getItem shown at....
// https://www.slingacademy.com/article/using-localstorage-with-typescript-developers-guide/

export function setItem<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
}

export function getItem<T>(key: string): T | null {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) as T : null;
}

export function removeChildrenFrom(element: HTMLElement): void
{
    while (element.firstChild) 
        element.removeChild(element.firstChild);
}

export function removeUrlParam(param: string): void
{
    const url = new URL(window.location.href);
    url.searchParams.delete(param);
    window.history.replaceState({}, '', url.toString());
}

export function addUrlParam(param: string, value: string): void
{
            //Set the job number as url parameter
        let url = new URL(window.location.href);
        url.searchParams.set(param, value);
        window.history.replaceState(null, "", url.toString());
}

export function scrollDownFromTop(height: number)
{
        window.scrollTo({
            top: height,
            behavior: 'smooth' // optional: 'auto' for instant scroll
        });
}

export function appendAlertToParent(parent: HTMLElement, alertKind: "danger" | "success", message: string)
{
    removeAlertFromParent(parent);
    let alert: HTMLElement = document.createElement("div");
    alert.classList.add("alert", `alert-${alertKind}`, "mt-2");
    alert.setAttribute("role", "alert");
    alert.textContent = message;
    parent.appendChild(alert);
}

export function removeAlertFromParent(parent: HTMLElement)
{
    for (let i = 0; i < parent.children.length; i++)
    {
        let childElement: Element | null = parent.children.item(i);
        if (childElement?.classList.contains("alert"))
        {
            if (childElement !== null)
                parent.removeChild(childElement);
        }
    }   
}


