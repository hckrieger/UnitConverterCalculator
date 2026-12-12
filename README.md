# Unit Converter Calculator

A generic, single-page unit converter calculator app that runs on the browser.
This program may be used in any organizational setting to assist with the math in converting a total unit quantity into the respective units they are to be organized in (pallets, layers, stacks, units).  
* Proven to run on major web browsers (Chrome, Edge, Firefox).
* Formatted to display on various screen sizes from mobile screen to desktop monitor. 
* Contains no hyperlinks to other webpages.
* Any numeric data entered and information resulted from is internal to the browser, shortlived in memory, and will not be stored nor sent over the internet. 
* Uses generic terminology; no company-specific information or unit terms will be in the code or resulting program.  
* Can be run offline or hosted internally from a single html file
* Is free, open-source, and non-proprietary so the program may be freely shared or downloaded for use, as may the source code be cloned and modified to fit the use case of any person or organization (see [License](https://github.com/hckrieger/UnitConverterCalculator/blob/main/LICENSE))

## Description

* See download instructions below
* When opened a form will display
* Input form data
    1. Total units
    2. Units in stack
    3. Stacks in layer
    4. Layers on pallet
* When submitted, the program will execute conversion math on data entered.
* Output data
    1. Quick Info
        1. Full pallets
        2. Layers on partial pallet
        3. Stacks in partial layer
        4. Units in partial stack
    2. Stack quantity
    3. Stacks in layer
    4. Layer quantity (in units contained in)
    5. Layers on pallet
    6. Full pallet quantity (in units contained in)
    7. Full pallets
    8. Partial pallet quantity (in units contained in)
    9. Total quantity
* All entered data and resulting information will disappear once resubmitted or cleared.  

## Getting Started for Users

### Download and Run 
* Go to this repo's Releases section to download index.html file.
* Look for it in your device's Downloads folder.
* Double click it and the program will open on the device's set default browswer
* Other important stuff
    * When renaming file, do not remove the ".html" extension from the end of it, but can rename the rest of it.  
        * Example: from index.html to quickCalc.html or whichever else
    * Move the file to whichever folder that you wish and add to favorites or Quick Access.  


## Getting Started for Developers

### Dependencies

It is not recommened to modify the downloaded html file directly.  If looking to modify the program, read the documentation on how to install and use these technologies to have the optimal development environment set up to do so.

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

* 0.2
    * Various bug fixes and optimizations
    * See [commit change]() or See [release history]()
* 0.1
    * Initial Release

## License

This project is licensed under the MIT License - see the [LICENSE.md](https://github.com/hckrieger/UnitConverterCalculator/blob/main/LICENSE) file for details
