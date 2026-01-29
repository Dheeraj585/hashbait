const textContainer = document.getElementById('text-container');
        const colorBox = document.getElementById('colorbox');
        const colorChangeBtn = document.getElementById('colorchange');
        const fontSizeSlider = document.getElementById('fontsize');
        const italicBtn = document.getElementById('italic');
        const underlineBtn = document.getElementById('underline');
        const boldBtn = document.getElementById('bold');
        const fontList = document.getElementById('list');
        const getStyleBtn = document.getElementById('getstyle');
        const cssPropsDisplay = document.getElementById('css-props');

        
        colorChangeBtn.onclick = function() {
            textContainer.style.color = colorBox.value;
        };

        
        fontSizeSlider.oninput = function() {
            textContainer.style.fontSize = fontSizeSlider.value + "px";
        };

      
        italicBtn.onclick = function() {
            if (textContainer.style.fontStyle === "italic") {
                textContainer.style.fontStyle = "normal";
            } else {
                textContainer.style.fontStyle = "italic";
            }
        };

        
        underlineBtn.onclick = function() {
            if (textContainer.style.textDecoration === "underline") {
                textContainer.style.textDecoration = "none";
            } else {
                textContainer.style.textDecoration = "underline";
            }
        };

       
        boldBtn.onclick = function() {
            if (textContainer.style.fontWeight === "bold") {
                textContainer.style.fontWeight = "normal";
            } else {
                textContainer.style.fontWeight = "bold";
            }
        };

       
        fontList.onchange = function() {
            textContainer.style.fontFamily = fontList.value;
        };

        
        getStyleBtn.onclick = function() {
            
            const color = colorBox.value || "black";
            const size = fontSizeSlider.value + "px";
            const family = fontList.value;
            const decoration = textContainer.style.textDecoration || "none";
            const style = textContainer.style.fontStyle || "normal";
            const weight = textContainer.style.fontWeight || "normal";

            
            let cssString = `color: ${color}; `;
            cssString += `font-size: ${size}; `;
            cssString += `font-family: ${family}; `;
            cssString += `text-decoration: ${decoration}; `;
            cssString += `font-style: ${style}; `;
            cssString += `font-weight: ${weight};`;

            cssPropsDisplay.textContent = cssString;
        }