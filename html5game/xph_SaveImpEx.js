

function saveExport(argument0) 	
	{
		
	function download(filename, text) 
		{
		var element = document.createElement('a');
		element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
		element.setAttribute('download', filename);

		element.style.display = 'none';
		document.body.appendChild(element);

		element.click();

		document.body.removeChild(element);
		}

		var text = argument0;
		var filename = "logistics.txt";
		
		download(filename, text);	
	}
	
function saveImport()
	{
	var input = document.createElement('input');
		input.setAttribute('type', 'file');
		input.setAttribute('id', 'input');
		input.style.display = 'none';
		document.body.appendChild(input);
		
		input.addEventListener('change', function(e) 
			{
			var file = input.files[0];
			var textType = /text.*/;

			if (file.type.match(textType)) 
				{
				var reader = new FileReader();

				reader.onload = function(e) 
					{
					gml_Script_gmcallback_import(-1,-1,reader.result);
					}
				reader.readAsText(file);   
				} 
			});
		input.click();
		document.body.removeChild(input);
	}
