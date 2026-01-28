function getAG () {
	var ag = null;
	document.domain = "armorgames.com";

	function checkForAGI() {
		try {
			if (typeof parent.agi !== 'undefined') 
				{
				ag = new ArmorGames({
					user_id: parent.apiAuth.user_id,
					auth_token: parent.apiAuth.auth_token,
					game_id: parent.apiAuth.game_id,
					api_key: 'D4D6BC1F-6020-4184-A800-4696BE0AFFCA',
					agi: parent.agi
					//env: 'stage'
				});

				// ... you can start doing AG requests
				} 
				
			ag.setPurchaseHandler(function(pEvent) {
						if (pEvent.type == 'completePurchase') {
							console.log('Completed purchase');
							checkPurchase();
							}
						else 
							{
							console.log('cancelled purchase.');
							}
						});
			} 
			catch(e) 
			{
			console.log("AGI not loaded");
			}
		}
	checkForAGI();
	
	return(ag);
}

function userAG() {
	ag = getAG();
    console.log("User is "+parent.apiAuth.user_id);

}

function showStore(argument0) {
	/* 
		??
	*/
	ag = getAG();

	try {
		if (parent.apiAuth.user_id)
			{
			ag.showStorefront(argument0);
			console.log("Storefront loaded");
			}
		else
			{
			gml_Script_gmcallback_aguser(-1,-1,"");
			console.log("User not logged in");
			}
	} catch(e) {
		console.log("Error: Cannot display storefront");
		// return -1;
	}
}

function checkPurchase() 
	{
	ag = getAG();
	ag.retrievePurchases().then(function(response) {
    for(var index in response) {
        if(response[index].purchase.success) {
            // console.log('Type is '+response[index].product.type+'!');
			console.log('You have purchased '+response[index].product.sku+'!');
			// console.log('success = '+response[index].purchase.success+'!');
			gml_Script_gmcallback_iaps(-1,-1,response[index].product.sku);
        }
    }
	});	
}


function crazyAd() {
	const { CrazySDK } = window.CrazyGames;
	const crazysdk = CrazySDK.getInstance();
	
	function crazyADfinish() {
		 console.log("Ad finished");
		 gml_Script_gmcallback_iaps(-1,-1,"crazy");
	  }
	function installListeners() {
		crazysdk.addEventListener('adFinished', crazyADfinish);
	  }
	installListeners();
	crazysdk.init();
	crazysdk.requestAd('rewarded');
}