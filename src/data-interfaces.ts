namespace App {
    export interface CalculationData //Define the structure of the data that will be calculated and displayed to the user
    {
        total: number;
        fullLoads: number;
        leftoverLayers: number;
        leftoverStacks: number;
        leftoverUnits: number;
        stackQty: number;
        stacksInLayer: number;
        layerQty: number;
        layersOnLoad: number;
        fullLoadQty: number;
        qtyInFullLoads: number;
        partialLoadQty: number;
    }   

    export interface JobData
    {
        jobName: string;
        jobNumber: number;
        calculations: CalculationData[]
    }
}