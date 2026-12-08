function addBreak(configuration) {
	var mc = document.getElementById("modalContent");
	if(configuration.number === undefined || isNaN(configuration.number)=== true) {
		if(configuration.parentContainerId) {
			var children = mc.getElementsByTagName('div');

			for(var i = 0; i< children.length; i++) {
				if(children[i].getAttribute('id') == configuration.parentContainerId)
				{
					children[i].appendChild(document.createElement('br'));
				}
			}
		}
		else {
			mc.appendChild(document.createElement('br'));
		}

	}
	else {
		for (n=0; n< configuration.number; n++) {
			if (configuration.parentContainerId) {
				var children = mc.getElementsByTagName('div');

				for(var i = 0; i< children.length; i++) {
					if(children[i].getAttribute('id') == configuration.parentContainerId)
					{
						children[i].appendChild(document.createElement('br'));
					}
				}
			}
			else {
				mc.appendChild(document.createElement('br'));
			}
		}
	}
}

function addButton(label, className ,command, buttonProperties) {
	var mc = document.getElementById("modalContent");
	const Button = document.createElement("button");
	Button.type = 'button';

	Button.innerHTML = label;
	Button.className = className;
	if(command) {
		Button.addEventListener("click", command, false);
	}
	if(buttonProperties) {
		buttonProperties.forEach(element => {
			Button[element.name] = element.value
		});
	}

	mc.appendChild(Button);
	mc.appendChild(document.createElement('br'));
}

function addButtonV2(configuration) {
	var mc = document.getElementById("modalContent");
    const iD = `btn_${configuration.label.replace(/ /g, '')}`.toLowerCase()
	const Button = document.createElement("button");
	Button.type = 'button';
    Button.id = iD;
	Button.innerHTML = configuration.label;
	Button.className = configuration.className;
	if(configuration.command) {
		Button.addEventListener("click", configuration.command, false)
	}
	if (configuration.buttonProperties) {
		configuration.buttonProperties.forEach(element => {
			Button[element.name] = element.value
		});
	}
	
	if(configuration.parentContainerId)	{
		var children = mc.getElementsByTagName('div');

		for(var i = 0; i < children.length; i++) {
			if(children[i].getAttribute('id') == configuration.parentContainerId)
			{
				children[i].appendChild(Button)
			}
		}
	}
	else {
		mc.appendChild(Button);
	}

	if (configuration.style) {
		Button.style = configuration.style;
	}

	mc.appendChild(document.createElement('br'));
}

function addCheckBoxV2(configuration) {
	var mc = document.getElementById("modalContent")
	var nameLabel = document.createElement('label');
	nameLabel.innerHTML = configuration.label;

	const cbID = `cb_${configuration.label.replace(/ /g, '')}`.toLowerCase()

	const checkBox = document.createElement("input");
	checkBox.type = 'checkbox';
	checkBox.id = cbID;

	if(configuration.parentContainerId)	{
		var children = mc.getElementsByTagName('div');

		for(var i = 0; i < children.length; i++) {
			if(children[i].getAttribute('id') == configuration.parentContainerId)
			{
				children[i].appendChild(nameLabel)
				children[i].appendChild(checkBox)
				children[i].appendChild(document.createElement('br'));
			}
		}
	}
	else {
		mc.appendChild(nameLabel)
		mc.appendChild(checkBox)
		mc.appendChild(document.createElement('br'));
	}

	if(configuration.checked) {
		document.getElementById(cbID).checked = configuration.checked;
	}

	if(configuration.labelStyle) {
		nameLabel.setAttribute("style", configuration.labelStyle)
	}

	if(configuration.checkBoxStyle) {
		nameLabel.setAttribute("style", configuration.checkBoxStyle)
	}

}

function addDatePicker(configuration) {
    var mc = document.getElementById("modalContent")

    const nameLabel = document.createElement("label");
	nameLabel.innerHTML = configuration.label;

	const dpID = `tb_${configuration.label.replace(/ /g, '')}`.toLowerCase()

	const nameDatePicker = document.createElement("input");
	nameDatePicker.type = 'date';
	nameDatePicker.id = dpID;

	if (configuration.style) {
		nameDatePicker.style = configuration.style;
	}

	if(configuration.parentContainerId)	{
		var children = mc.getElementsByTagName('div');

		for(var i = 0; i < children.length; i++) {
			if(children[i].getAttribute('id') == configuration.parentContainerId) {
				if(configuration.show_label === undefined || configuration.show_label === true) {
					children[i].appendChild(nameLabel)
					children[i].appendChild(document.createElement("br"))
				}
				children[i].appendChild(nameDatePicker)
				children[i].appendChild(document.createElement("br"))
			}
		}
	}
	else {
		if(configuration.show_label === undefined || configuration.show_label === true) {
			mc.appendChild(nameLabel)
			mc.appendChild(document.createElement("br"))
		}
		mc.appendChild(nameDatePicker)
		mc.appendChild(document.createElement("br"))
	}
	if(configuration.value) {
		console.log(tbID)
		document.getElementById(tbID).value = configuration.value;
	}
	if(configuration.focusOn === true) {
		setTimeout(function() {
			document.getElementById(tbID).focus();
		}, 0);

		document.getElementById(tbID).focus;
	}
}

function addDiv(configuration) {
	var mc = document.getElementById("modalContent")
	var newDiv = document.createElement('div');
	newDiv.id = `div_${configuration.label.replace(/ /g, '')}`.toLowerCase()

	if(configuration.style) {
		newDiv.setAttribute("style", configuration.style)
	}

	if(configuration.parentContainerId)	{
		var children = mc.getElementsByTagName('div');

		for(var i = 0; i < children.length; i++) {
			if(children[i].getAttribute('id') == configuration.parentContainerId)
			{
				children[i].appendChild(newDiv)
			}
		}
	}
	else {
		mc.appendChild(newDiv)
	}


	if(configuration.divProperties) {
		configuration.divProperties.forEach(element => {
			newDiv.setAttribute(element.name, element.value);
		})

	}

	if(configuration.class) {
		newDiv.setAttribute("class", configuration.class)
	}
}

function addFilePicker(configuration) {
	let id = `fp_${configuration.label.replace(/ /g, '')}`.toLowerCase();

	var mc = document.getElementById("modalContent");
	const picker = document.createElement("input");
	picker.type = 'file';
	picker.id = id;
	picker.addEventListener("change", configuration.listener);

	if(configuration.parentContainerId) {
		var children = mc.getElementsByTagName('div');// any tag could be used here..

		for(var i = 0; i< children.length;i++)
		{
		  if (children[i].getAttribute('id') == configuration.parentContainerId) // any attribute could be used here
		  {
			children[i].appendChild(picker)
		  }
		}
	}
	else {
		mc.appendChild(picker)
	}
}

function addHiddenValue(configuration) {
	var mc = document.getElementById("modalContent");
	const para = document.createElement("h2");
	para.style = "display:none"
	para.id = `hv_${configuration.label.replace(/ /g, '')}`.toLowerCase();

	const text = document.createTextNode(configuration.value)
	para.appendChild(text)

	if(configuration.parentContainerId)	{
		var children = mc.getElementsByTagName('div');

		for(var i = 0; i < children.length; i++) {
			if(children[i].getAttribute('id') == configuration.parentContainerId) {
				children[i].appendChild(para)
			}
		}
	}
	else {
		mc.appendChild(para)
		mc.appendChild(document.createElement('br'))
	}
	
}

function addLabel(configuration) {
	var mc = document.getElementById("modalContent");
	const nameLabel = document.createElement("label");
	nameLabel.innerHTML = configuration.label;
	nameLabel.style = configuration.style;
	

	if(configuration.parentContainerId)	{
		var children = mc.getElementsByTagName('div');

		for(var i = 0; i < children.length; i++) {
			if(children[i].getAttribute('id') == configuration.parentContainerId) {
				children[i].appendChild(nameLabel)
			}
		}
	}
	else {
		mc.appendChild(nameLabel)
		mc.appendChild(document.createElement('br'))
	}
}

function addRadioButtons(configuration) {
    const mc = document.getElementById("modalContent");
    const newDiv = document.createElement('div');
    newDiv.id =
        `div_${configuration.label.replace(/ /g, '')}`.toLowerCase();
    // Main Label
    if (configuration.show_label === true) {
        const labelDiv = document.createElement('div');
        labelDiv.innerHTML = configuration.label;
        if (configuration.style) {
            labelDiv.style = configuration.style;
        }
        newDiv.appendChild(labelDiv);
    }
    // Options
    if (configuration.options) {
        configuration.options.forEach((element, index) => {
            // Row Container
            const rowDiv = document.createElement('div');
            rowDiv.style.display = "flex";
            rowDiv.style.alignItems = "center";
            rowDiv.style.gap = "8px";
            rowDiv.style.marginBottom = "10px";
            // Radio
            const radioInput = document.createElement('input');
            radioInput.type = 'radio';
            radioInput.name =
                `${configuration.label.replace(/ /g, '')}Selection`;
            radioInput.value = element.value || element.label;
            radioInput.id =
                `rb_${configuration.label.replace(/ /g, '')}-${index}`;

            if (element.selected) {
                radioInput.checked = true;
            }
            // Radio Label
            const radioLabel = document.createElement('label');
            radioLabel.textContent = element.label;
            radioLabel.htmlFor = radioInput.id;
            rowDiv.appendChild(radioInput);
            rowDiv.appendChild(radioLabel);
            // Dynamic Controls
            if (element.controls) {
                element.controls.forEach((control, controlIndex) => {
                    let controlElement;
                    switch (control.type.toLowerCase()) {
                        // TEXTBOX
                        case "textbox":
                            controlElement = document.createElement('input');
                            controlElement.type = 'text';
                            controlElement.placeholder = control.placeholder || "";
							controlElement.value = control.value || "";
                            controlElement.style = "width:200px; height:19px; margin-left:15px";
                            break;
                        // SELECT
                        case "select":
                            controlElement =
                                document.createElement('select');
                            if (control.options) {
                                control.options.forEach(optionValue => {
                                    const option = document.createElement('option');
                                    option.value = optionValue;
                                    option.textContent = optionValue;
                                    controlElement.appendChild(option);
                                });
                            }
							controlElement.value = control.value;
                            break;
                        default:
                            console.warn(
                                `Unknown control type: ${control.type}`
                            );
                            return;
                    }
                    // Shared attributes
                    controlElement.id =
                        `ctrl_${configuration.label.replace(/ /g, '')}_${index}_${controlIndex}`;
                    rowDiv.appendChild(controlElement);
                });
            }
            // Horizontal Display
            if (
                configuration.displayStyle &&
                configuration.displayStyle.toLowerCase() !== "vertical"
            ) {
                rowDiv.style.display = "inline-flex";
                rowDiv.style.marginRight = "20px";
            }
            newDiv.appendChild(rowDiv);
        });
    }
    // Parent Container
    if (configuration.parentContainerId) {
        const children = mc.getElementsByTagName('div');
        for (let i = 0; i < children.length; i++) {
            if ( children[i].getAttribute('id') === configuration.parentContainerId) {
                children[i].appendChild(newDiv);
            }
        }
    }
    else {
        mc.appendChild(newDiv);
        mc.appendChild(document.createElement('br'));
    }
}

function addSelectBox(labelForText, dataCollection, idProperty, displayProperty) {
	var mc = document.getElementById("modalContent");
	var nameLabel = document.createElement("label");
	nameLabel.innerHTML = labelForText;

	const nameSelect = document.createElement("select");
	nameSelect.id = `dd_${labelForText.replace(/ /g, '')}`;

	mc.appendChild(nameLabel);
	mc.appendChild(nameSelect);

	for (var i = 0; i<dataCollection.length; i++){
		var option = document.createElement("option");
		option.value = dataCollection[i][idProperty];
		option.text = dataCollection[i][displayProperty]
		nameSelect.appendChild(option);
	};


}

function addSelectBoxV2(configuration) {
	var mc = document.getElementById("modalContent");
	const ddID = `dd_${configuration.labelForText.replace(/ /g, '')}`.toLowerCase();
	const nameLabel = document.createElement("label");
	nameLabel.innerHTML = configuration.labelForText;

	const select = document.createElement("select");
	select.id = ddID;

	if(configuration.parentContainerId) {
		var children = mc.getElementsByTagName('div');

		for (var i=0; i<children.length;i++){
			if(children[i].getAttribute('id') == configuration.parentContainerId) {
				if(configuration.show_label === true) {
					children[i].appendChild(nameLabel)
				}
				children[i].appendChild(select)
				children[i].appendChild(document.createElement('br'))
			}
		}
	}
	else {
		if(configuration.show_label === true) {
			mc.appendChild(nameLabel)
		}
		mc.appendChild(select)
		mc.appendChild(document.createElement('br'))
	}

	for (var i = 0; i<configuration.dataCollection.length; i++){
		var option = document.createElement("option");
		option.value = configuration.dataCollection[i][configuration.idProperty];
		option.text = configuration.dataCollection[i][configuration.displayProperty]
		select.appendChild(option);
	};

	if(configuration.selectedValue && configuration.selectedValue.length >= 1) {
		document.getElementById(ddID).value = configuration.selectedValue;
	}
	else {
		document.getElementById(ddID).selectedIndex = -1;
	}

	if(configuration.onChangeCommit) {
		document.getElementById(ddID).addEventListener("change", configuration.onChangeCommit, false)
		configuration.onChangeCommit();
	}

	if(configuration.style) {
		select.setAttribute("style", configuration.style)
	}
	if(configuration.class) {
		select.setAttribute("class", configuration.class)
	}
}

function addTableV2(configuration) {
	var mc = document.getElementById("modalContent")
	let data = configuration.data;
	let tableRecords = configuration.tableRecords.replace(/ /g, '').toLowerCase();
	let columns = configuration.columns;
	let useDisplayPreferences = configuration.useDisplayPreferences
	let screenName = configuration.screenName

	var c, r;
	const DivOfTable = document.createElement('div');
	DivOfTable.style = "height:300px;overflow:auto;"


	const Table = document.createElement('table');
	Table.id = `table_${tableRecords}`
	Table.style = "width: 100%; border: 2px solid black;"

	const Header = document.createElement('thead')
	Table.appendChild(Header)
	const Body = document.createElement('tbody')
	Table.appendChild(Body)
	if(columns.length != undefined && columns.length >= 1) {
		for (var i = 0; i < columns.length; i++) {
			if(columns[i]["hidden"] == false) {
				Header.appendChild(document.createElement("th")).
				appendChild(document.createTextNode(columns[i]["label"]));
			}
		}

	var tableBody = Table.getElementsByTagName('tbody')[0];
    if(data && data.length) {
	for (var row = 0; row < data.length; row++) {

		var rowNum = tableBody.rows.length;
		var newRow = tableBody.insertRow(rowNum);
		newRow.setAttribute("class", "table_row_"+ isOdd(rowNum));

		for (var c= 0; c < columns.length; c++) {
			var newCell1 = newRow.insertCell(c);
			if(columns[c]["type"] == "text") {
				var text = document.createTextNode(data[row][columns[c]["value"]]);
				newCell1.appendChild(text);
			}
			else if(columns[c]["type"] == "textInput") {
				var textBox = document.createElement("input");
				textBox.type = 'text';
				textBox.value = data[row][columns[c]["value"]]
				newCell1.appendChild(textBox)
			}
            else if(columns[c]["type"] == "datePicker") {
				var textBox = document.createElement("input");
					textBox.type = 'date';
                
				try{
					const date = new Date(data[row][columns[c]["value"]]);
                	const formatted = date.toISOString().split('T')[0];
					textBox.value = formatted
				}
				catch {
					
				}
				newCell1.appendChild(textBox)
			}
			else if(columns[c]["type"] == "textArea") {
				const textArea = document.createElement("textarea");
				textArea.type = 'TextArea';
				textArea.rows = "4"
				textArea.cols = "50"
				textArea.value = data[row][columns[c]["value"]]

				newCell1.appendChild(textArea)
			}
			else if(columns[c]["type"] == "image") {
				
				if (data[row][columns[c]["value"]].length >= 5) {

					var image = document.createElement("img");
					image.src = `data:image/jpeg;base64, ${data[row][columns[c]["value"]]}`

					if([columns[c]["height"]] && [columns[c]["width"]]) {
						image.style = `height: ${[columns[c]["height"]]}; width: ${columns[c]["width"]}`
					}
					else if([columns[c]["height"]]) {
						image.style = `height: ${[columns[c]["height"]]};`
					}
					else if([columns[c]["width"]]) {
						image.style = `width: ${columns[c]["width"]};`
					}

					newCell1.appendChild(image);
				}
			}
			else if(columns[c]["type"] == "select") {
				const nameSelect = document.createElement("select");
				newCell1.appendChild(nameSelect);

				var dataCollection = columns[c]["options"];
				var idProperty = columns[c]["idProperty"];
				var displayProperty = columns[c]["displayProperty"];
				for (var i = 0; i< dataCollection.length; i++) {
					var option = document.createElement("option");
					option.value = dataCollection[i][idProperty];
					option.text = dataCollection[i][displayProperty];
					nameSelect.appendChild(option)
				};

				nameSelect.value = data[row][columns[c]["value"]];

				if(columns[c]["disabled"] === true) {
					nameSelect.setAttribute("disabled", true);
				}
			}

			else if(columns[c]["type"] == "hidden") {
				var textBox = document.createElement("input");
				textBox.type = 'text';
				textBox.value = data[row][columns[c]["value"]]
				newCell1.appendChild(textBox)
				newCell1.setAttribute("style", "display:none")
			}

			else if(columns[c]["type"] == "options") {
				for (var i = 0; i< columns[c].optionsLinks.length; i++) {
					var ancor = document.createElement("a")
					if (columns[c].optionsLinks[i].value){
						let desiredValue = columns[c].optionsLinks[i].value
						ancor.setAttribute('href', `${columns[c].optionsLinks[i].link}('${data[row][desiredValue]}')`);
					}
					else {
						ancor.setAttribute('href', `${columns[c].optionsLinks[i].link}`);
					}
					ancor.innerText = columns[c].optionsLinks[i].label;
					newCell1.appendChild(ancor);
				};

			}

		}
    }
	}
}

	DivOfTable.appendChild(Table);

	if(configuration.parentContainerId) {
		var children = mc.getElementsByTagName('div');

		for(var i = 0; i<children.length; i++) {
			if(children[i].getAttribute('id') == configuration.parentContainerId) {
				children[i].appendChild(DivOfTable);
			}
		}
	}
	else {
		mc.appendChild(DivOfTable);
	}
}

function addTextAreaV2(configuration) {
	var mc = document.getElementById("modalContent");
	var nameLabel = document.createElement("label");
	nameLabel.innerHTML = configuration.label;

	let id = `ta_${configuration.label.replace(/ /g, '')}`.toLowerCase();

	const TextArea = document.createElement("input");
	TextArea.type = 'TestArea';
	TextArea.id = id;

	if(!configuration.rows){
		TextArea.rows = "4"
	}
	else {
		TextArea.rows = configuration.rows
	}

	if(!configuration.cols){
		TextArea.cols = "50"
	}
	else {
		TextArea.cols = configuration.cols
	}

	if(configuration.parentContainerId)	{
		var children = mc.getElementsByTagName('div');

		for(var i = 0; i < children.length; i++) {
			if(children[i].getAttribute('id') == configuration.parentContainerId) {
				children[i].appendChild(nameLabel);
				children[i].appendChild(document.createElement('br'));
				children[i].appendChild(TextArea);
				children[i].appendChild(document.createElement('br'));
			}
		}
	}
	else {
		mc.appendChild(nameLabel);
		mc.appendChild(document.createElement('br'));
		mc.appendChild(TextArea);
		mc.appendChild(document.createElement('br'));
	}

	mc.appendChild(nameLabel);
	mc.appendChild(document.createElement('br'));
	mc.appendChild(TextArea);
	mc.appendChild(document.createElement('br'));

	if(configuration.value && configuration.value.length >= 0) {
		document.getElementById(id).value = configuration.value;
	}
}

function addTypeAheadBox(configuration) {
	var mc = document.getElementById("modalContent");
	let id = `tb_${configuration.label.replace(/ /g, '')}`.toLowerCase();
	
	var nameLabel = document.createElement("label");
	nameLabel.innerHTML = configuration.label;

	var listOfValues = document.createElement("datalist")
	listOfValues.id = `dl_${configuration.label.replace(/ /g, '')}`.toLowerCase();

	const nameTextBox = document.createElement("input");
	nameTextBox.style = "width:100%; background-color:white"
	nameTextBox.setAttribute('list', `dl_${configuration.label.replace(/ /g, '')}`.toLowerCase()),
	nameTextBox.id = id;

	if(configuration.parentContainerId) {
		var children = mc.getElementsByTagName('div');// any tag could be used here..

		for(var i = 0; i< children.length;i++)
		{
		  if (children[i].getAttribute('id') == configuration.parentContainerId) // any attribute could be used here
		  {
			children[i].appendChild(nameLabel);
			children[i].appendChild(document.createElement('br'));	
			children[i].appendChild(nameTextBox);
			children[i].appendChild(document.createElement('br'));		
		  }
		}
	}
	else {
		mc.appendChild(nameLabel);
		mc.appendChild(document.createElement('br'));	
		mc.appendChild(nameTextBox);
		mc.appendChild(document.createElement('br'));
	}

	for (var i = 0; i<configuration.dataCollection.length; i++){
		var option = document.createElement("option");
		option.value = configuration.dataCollection[i][configuration.displayProperty];
		listOfValues.appendChild(option);
	};

	if(configuration.value && configuration.value.length >= 0) {
		document.getElementById(id).value = configuration.value;
	}

	mc.appendChild(listOfValues)

}

function addOnCloseAction(action)	
{
	closeButton = document.getElementById("modal_close").onclick = action;
}

function addTextBoxV2(configuration) {
	var mc = document.getElementById("modalContent");

	const nameLabel = document.createElement("label");
	nameLabel.innerHTML = configuration.label;

	const tbID = `tb_${configuration.label.replace(/ /g, '')}`.toLowerCase()

	const nameTextBox = document.createElement("input");
	nameTextBox.type = 'text';
	nameTextBox.id = tbID;

	if (configuration.style) {
		nameTextBox.style = configuration.style;
	}

	if(configuration.parentContainerId)	{
		var children = mc.getElementsByTagName('div');

		for(var i = 0; i < children.length; i++) {
			if(children[i].getAttribute('id') == configuration.parentContainerId) {
				if(configuration.show_label === undefined || configuration.show_label === true) {
					children[i].appendChild(nameLabel)
					children[i].appendChild(document.createElement("br"))
				}
				children[i].appendChild(nameTextBox)
			}
		}
	}
	else {
		if(configuration.show_label === undefined || configuration.show_label === true) {
			mc.appendChild(nameLabel)
			mc.appendChild(document.createElement("br"))
		}
		mc.appendChild(nameTextBox)
	}
	if(configuration.value) {
		document.getElementById(tbID).value = configuration.value;
	}
	if(configuration.focusOn === true) {
		setTimeout(function() {
			document.getElementById(tbID).focus();
		}, 0);

		document.getElementById(tbID).focus;
	}
}
