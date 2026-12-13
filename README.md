# Unit Converter Calculator

A generic, single-page unit converter calculator app that runs on the browser.
This program may be used in any organizational setting to automate the math in converting a total quantity into the respective units they are to be organized in (loads, layers, stacks, units).  
* Proven to run on major web browsers (Chrome, Edge, Firefox).
* Formatted to display on different screen sizes from mobile screen to desktop monitor. 
* Does not contain hyperlinks to other webpages.
* Any numeric data entered and information outputted is internal to the browser, shortlived in memory, and will not be sent over the internet. 
* Uses generic terminology; no company-specific information or designations will be in the code or resulting program.  
* Can be run offline from a single file or hosted on a server online with the project files. 
* Is free, open-source, and non-proprietary so the program may be freely shared or downloaded for use, as may the source code be cloned and modified to fit the use case of any person or organization (see [License](https://github.com/hckrieger/UnitConverterCalculator/blob/main/LICENSE))

## Description

* See download instructions below
* When opened a form will display
* Input form data
    * Total quantity
    * Stack quantity
    * Stacks in layer
    * Layers on load
* When submitted, the program will execute conversion math on data entered.
* Output data
    * Quick Info
        * Full loads
        * Layers on partial load
        * Stacks in partial layer
        * Units in partial stack
    * Stack quantity
    * Stacks in layer
    * Layer quantity (in units contained in)
    * Layers on load
    * Full load quantity (in units contained in)
    * Full loads
    * Full loads quantity (in units contained in)
    * Partial load quantity (in units contained in)
    * Total quantity
* All entered data and resulting information will disappear once resubmitted or cleared.  

## Getting Started for Users

### Basic-offline release
* Go to this repo's [Release](https://github.com/hckrieger/UnitConverterCalculator/releases) and find chosen version of Basic-offline to download.
* Under Assets click the quickCalc.html link to download it.
* Look for it in your device's Downloads folder.
* Double click it and the program will open on the device's set default browser.
* Other important stuff:
    * If renaming file, do not remove the ".html" extension if it is seen having one.  You may rename the rest of it with that attached.  
        * Example: from quickCalc.html to unitConversion.html whichever else (optional).
    * Move the file to whichever folder that you wish and add to favorites or Quick Access.  

### Basic-online release
* Disclaimer: Has not been tested to run on a web server in production.
* Go to this repo's [Release](https://github.com/hckrieger/UnitConverterCalculator/releases) and find the choson version of Basic-online to download.
* Download the quickCalc.zip file under Assets and extract it.
* Put the index.html and associated assets folder in the root path of where it would be run.  

## Getting Started for Developers

### Dependencies

If looking to modify the program, it is not recommened to modify the downloaded html file or project files directly.  Instead, download or clone this repository and set up your development environment with these technologies for optimal development experience:

* Code editor: [VS Code](https://code.visualstudio.com/download)
* Version Control: [Git](https://git-scm.com/)
* Package Manager: [Node (npm)](https://nodejs.org/en/download)
* Programming Language: [Typescript](https://www.typescriptlang.org/)
* Build Tool: [Vite](https://vite.dev/)
    * Vite plugins
        * [vite-plugin-singlefile](https://github.com/richardtallent/vite-plugin-singlefile) to build it into a single html file to run offline
            * This is done for easy offline access on device.  The author of this plugin states: "Bundling your entire site into one file isn't recommended for most situations.  In particular, this is not a good idea, performance-wise, for hosting a site on a normal web server."  So test with your own discretion whether hosting it on a server from one file is feasbile for you or whether the webfiles should be built, optimized, or deployed without this plugin.
        * [vite-plugin-purgecss-updated-v5](https://github.com/rsnakdmx/vite-plugin-purgecss-v5) to trim file size by removing unused [Bootstrap](https://getbootstrap.com/) CSS styles from file. (Note: A minified bootstrap css file is embedded directly in the project and referenced in the HTML file.)


## Authors

Name: H.C. Krieger  
Email: hckrieger77@outlook.com

## Version History

* [Basic-offline](https://github.com/hckrieger/UnitConverterCalculator/releases/tag/v1.0)
    * Lightweight with basic functionality
    * Can be run offline from from a single file

* [Basic-online](https://github.com/hckrieger/UnitConverterCalculator/releases/tag/v1.00)
    * Project files that are meant to be run on a webserver
    * Disclaimer: Has not been tested to run on a web server in production.


## License

This project is licensed under the MIT License - see the [LICENSE.md](https://github.com/hckrieger/UnitConverterCalculator/blob/main/LICENSE) file for details
