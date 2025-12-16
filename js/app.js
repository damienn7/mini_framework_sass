var SAS = {

	loadComponent: function (el, name, props = {}) {
	    var url = "components/" + name + ".html";

	    fetch(url)
	        .then(function (response) {
	            if (!response.ok) {
	                throw new Error("Composant introuvable : " + name);
	            }
	            return response.text();
	        })
	        .then(function (html) {

	            el.innerHTML = html.replace(/\{\{([\w-]+)\}\}/g, function (_, key) {
	                return props[key] || "";
	            });

	            // 🔁 Charger les composants imbriqués
	            SAS.initComponents(el);
	        })
	        .catch(function (error) {
	            console.error(error);
	        });
	},
	
	initComponents: function (root = document) {
	    root.querySelectorAll("[data-sas-component]").forEach(function (el) {
	        // ⚠️ éviter de recharger un composant déjà traité
	        if (el.__sasLoaded) return;
	        el.__sasLoaded = true;

	        var name = el.getAttribute("data-sas-component");
	        if (!name) return;

	        SAS.loadComponent(el, name, { ...el.dataset });
	    });
	},

	init: function () {
	    SAS.initComponents();

	    SAS.theme.init();
		SAS.menu.init();

	    document.addEventListener("click", function (event) {
	        var toggle = event.target.closest("[data-sas-theme-toggle]");
			var menu = event.target.closest("[data-sas-theme-toggle-openmenu]");
			var close = event.target.closest("[data-sas-theme-toggle-closemenu]");
	        if (!toggle && !menu && !close) {
				return;
			}
			
			let expr = 	{
				toggle: toggle,
				menu: menu,
				close: close
			}
			
			console.log(expr);
			
			if (expr.toggle != null) {
		        event.preventDefault();
		        SAS.theme.toggle();				
			}
			
			if (expr.menu != null) {
			    event.preventDefault();
			    SAS.menu.toggle("open");	
			}
			
			if (expr.close != null) {
			    event.preventDefault();
			    SAS.menu.toggle("close");			
			}

	    });
	},

	menu: {
		storageKey: "sas-menu-burger",
		defaultState: "menu-close",

		init: function () {
		    var saved = localStorage.getItem(this.storageKey);
		    this.set(saved || this.defaultState);
		},

		set: function (name) {
		    document.documentElement.classList.remove(
		        "menu-close",
				"menu-open"
		    );
		    document.documentElement.classList.add("menu-" + name);
		    localStorage.setItem(this.storageKey, name);
		},

		toggle: function (state) {
		    var isOpen = document.documentElement.classList.contains("menu-"+state);
		    this.set(state);
		}
	},
	
    theme: {
        storageKey: "sas-theme",
        defaultTheme: "light",

        init: function () {
            var saved = localStorage.getItem(this.storageKey);
            this.set(saved || this.defaultTheme);
        },

        set: function (name) {
            document.documentElement.classList.remove(
                "theme-light",
                "theme-dark",
                "theme-solarized"
            );
            document.documentElement.classList.add("theme-" + name);
            localStorage.setItem(this.storageKey, name);
        },

        toggle: function () {
            var isDark = document.documentElement.classList.contains("theme-dark");
            this.set(isDark ? "light" : "dark");
        }
		
    }
};

document.addEventListener("DOMContentLoaded", SAS.init);