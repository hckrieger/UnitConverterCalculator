# Unit Converter Calculator

A generic, single-page unit converter calculator app that runs on the browser.
This program may be used in any organizational setting to automate the math in converting a total quantity into the respective units they are to be organized in (pallets, layers, stacks, units).  
* Proven to run on major web browsers (Chrome, Edge, Firefox).
* Formatted to display on various screen sizes from mobile screen to desktop monitor. 
* Does not contain hyperlinks to other webpages.
* Any numeric data entered and information outputted is internal to the browser, shortlived in memory, and will not be stored nor sent over the internet. 
* Uses generic terminology; no company-specific information or unit designations will be in the code or resulting program.  
* Can be run offline or hosted internally from a single html file
* Is free, open-source, and non-proprietary so the program may be freely shared or downloaded for use, as may the source code be cloned and modified to fit the use case of any person or organization (see [License](https://github.com/hckrieger/UnitConverterCalculator/blob/main/LICENSE))

## Description

* See download instructions below
* When opened a form will display
* Input form data
    * Total units
    * Units in stack
    * Stacks in layer
    * Layers on pallet
* When submitted, the program will execute conversion math on data entered.
* Output data
    * Quick Info
        * Full pallets
        * Layers on partial pallet
        * Stacks in partial layer
        * Units in partial stack
    * Stack quantity
    * Stacks in layer
    * Layer quantity (in units contained in)
    * Layers on pallet
    * Full pallet quantity (in units contained in)
    * Full pallets
    * Partial pallet quantity (in units contained in)
    * Total quantity
* All entered data and resulting information will disappear once resubmitted or cleared.  

## Getting Started for Users

### Download and Run 
* Go to this repo's [Release](https://github.com/hckrieger/UnitConverterCalculator/releases/tag/v1.0).
* Under Assets click the quickCalc.html link to download it.
* Look for it in your device's Downloads folder.
* Double click it and the program will open on the device's set default browser.
* Other important stuff:
    * When renaming file, do not remove the ".html" extension if it is seen having one.  you can rename the rest of it with that attached.  
        * Example: from quickCalc.html to unitConversion.html whichever else.
    * Move the file to whichever folder that you wish and add to favorites or Quick Access.  


## Getting Started for Developers

### Dependencies

If looking to modify the program, it is not recommened to modify the downloaded html file directly.  Instead, read the documentation on how to install and use these technologies to have the optimal development environment set up to do so:

* Code editor: [VS Code](https://code.visualstudio.com/download)
* Version Control: [Git](https://git-scm.com/)
* Package Manager: [Node (npm)](https://nodejs.org/en/download)
* Programming Language: [Typescript](https://www.typescriptlang.org/)
* Build Tool: [Vite](https://vite.dev/)
    * Vite plugins
        * [vite-plugin-singlefile-offline](https://github.com/Jacobinwwey/vite-plugin-singlefile-offline) to build it into a single html file
        * [vite-plugin-purgecss-updated-v5](https://github.com/rsnakdmx/vite-plugin-purgecss-v5) to trim file size by removing unused [Bootstrap](https://getbootstrap.com/) CSS styles from file. (Note: Bootstrap styles are embedded directly in the project and referenced in the HTML file.)

## Authors

Name: H.C. Krieger  
Email: hckrieger77@outlook.com

## Version History

* [Basic v1.0](https://github.com/hckrieger/UnitConverterCalculator/releases/tag/v1.0)
    * Lightweight with basic functionality


## License

This project is licensed under the MIT License - see the [LICENSE.md](https://github.com/hckrieger/UnitConverterCalculator/blob/main/LICENSE) file for details
