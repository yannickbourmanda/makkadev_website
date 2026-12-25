/*
 * ============================================================================
 * MakkaDev — Formulaire de contact Netlify
 * Validation française, état de chargement, prévention des doubles envois,
 * message de succès affiché uniquement après une réponse HTTP réussie.
 * ============================================================================
 */
(function () {
  "use strict";

  var config = window.MAKKADEV_CONFIG || {};
  var formConfig = config.form || {};

  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) {
      return;
    }

    // Le formulaire est validé en JavaScript ; les attributs HTML5 restent
    // actifs si JavaScript est désactivé.
    form.noValidate = true;

    var submitBtn = form.querySelector('[type="submit"]');
    var submitLabel = form.querySelector("[data-submit-label]");
    var formBody = document.querySelector("[data-form-body]");
    var successPanel = document.querySelector("[data-form-success]");
    var errorAlert = document.querySelector("[data-form-error]");
    var errorText = errorAlert ? errorAlert.querySelector("[data-form-error-text]") : null;
    var restartBtn = document.querySelector("[data-form-restart]");
    var isSubmitting = false;

    var fieldNames = [
      "nom",
      "email",
      "telephone",
      "sujet",
      "type-demande",
      "message",
      "consentement"
    ];

    var defaultErrorText =
      "Votre message n'a pas pu être envoyé. Vérifiez votre connexion puis réessayez. " +
      "Si le problème persiste, contactez-nous directement par e-mail ou sur WhatsApp.";

    function field(name) {
      return form.elements[name];
    }

    function errorElement(name) {
      return document.getElementById("err-" + name);
    }

    function getError(name) {
      var input = field(name);
      if (!input) {
        return "";
      }

      var value = typeof input.value === "string" ? input.value.trim() : "";

      switch (name) {
        case "nom":
          if (!value) {
            return "Veuillez indiquer votre nom complet.";
          }
          if (value.length < 2) {
            return "Votre nom doit contenir au moins 2 caractères.";
          }
          if (value.length > 100) {
            return "Votre nom ne doit pas dépasser 100 caractères.";
          }
          return "";

        case "email":
          if (!value) {
            return "Veuillez indiquer votre adresse e-mail.";
          }
          if (value.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
            return "Veuillez saisir une adresse e-mail valide (ex. nom@domaine.com).";
          }
          return "";

        case "telephone":
          if (!value) {
            return "";
          }
          if (!/^[0-9+().\s-]+$/.test(value)) {
            return "Le numéro peut contenir uniquement des chiffres, des espaces, des parenthèses, des tirets et le signe +.";
          }
          var digits = value.replace(/\D/g, "");
          if (digits.length < 6 || digits.length > 15) {
            return "Veuillez saisir un numéro de téléphone valide (6 à 15 chiffres).";
          }
          return "";

        case "sujet":
          if (!value) {
            return "Veuillez préciser le sujet de votre message.";
          }
          if (value.length < 3) {
            return "Le sujet doit contenir au moins 3 caractères.";
          }
          if (value.length > 120) {
            return "Le sujet ne doit pas dépasser 120 caractères.";
          }
          return "";

        case "type-demande":
          if (!value) {
            return "Veuillez sélectionner le type de votre demande.";
          }
          return "";

        case "message":
          if (!value) {
            return "Veuillez rédiger votre message.";
          }
          if (value.length < 10) {
            return "Votre message doit contenir au moins 10 caractères.";
          }
          if (value.length > 2000) {
            return "Votre message ne doit pas dépasser 2 000 caractères.";
          }
          return "";

        case "consentement":
          if (!input.checked) {
            return "Veuillez accepter que vos informations soient utilisées pour traiter votre demande.";
          }
          return "";

        default:
          return "";
      }
    }

    function setFieldError(name, message) {
      var input = field(name);
      var errorEl = errorElement(name);
      if (!input) {
        return;
      }
      if (message) {
        input.setAttribute("aria-invalid", "true");
      } else {
        input.removeAttribute("aria-invalid");
      }
      if (errorEl) {
        errorEl.textContent = message || "";
      }
    }

    function clearErrors() {
      fieldNames.forEach(function (name) {
        setFieldError(name, "");
      });
    }

    function hideSubmitError() {
      if (errorAlert) {
        errorAlert.hidden = true;
      }
    }

    function showSubmitError() {
      if (errorAlert) {
        if (errorText) {
          errorText.textContent = defaultErrorText;
        }
        errorAlert.hidden = false;
        // Rendre l'alerte visible même si l'utilisateur a défilé jusqu'au bouton d'envoi
        errorAlert.setAttribute("tabindex", "-1");
        errorAlert.focus({ preventScroll: true });
        if (typeof errorAlert.scrollIntoView === "function") {
          var reduceMotion =
            typeof window.matchMedia === "function" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          errorAlert.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth",
            block: "center"
          });
        }
      }
    }

    function setSubmitting(state) {
      isSubmitting = state;
      form.setAttribute("aria-busy", state ? "true" : "false");
      if (submitBtn) {
        submitBtn.disabled = state;
        submitBtn.classList.toggle("is-loading", state);
      }
      if (submitLabel) {
        submitLabel.textContent = state ? "Envoi en cours…" : "Envoyer le message";
      }
    }

    function showSuccess() {
      hideSubmitError();
      if (formBody) {
        formBody.hidden = true;
      }
      if (successPanel) {
        successPanel.hidden = false;
        var title = successPanel.querySelector("h3");
        if (title) {
          title.setAttribute("tabindex", "-1");
          title.focus();
        }
      }
    }

    function resetFormView() {
      clearErrors();
      hideSubmitError();
      form.reset();
      if (formBody) {
        formBody.hidden = false;
      }
      if (successPanel) {
        successPanel.hidden = true;
      }
      setSubmitting(false);
      var firstField = field("nom");
      if (firstField) {
        firstField.focus();
      }
    }

    // Effacement en direct des messages d'erreur lorsque l'utilisateur corrige
    function handleFieldUpdate(event) {
      var name = event.target && event.target.name;
      if (name && fieldNames.indexOf(name) !== -1) {
        var input = field(name);
        if (input && input.getAttribute("aria-invalid") === "true") {
          setFieldError(name, getError(name));
        }
      }
    }

    form.addEventListener("input", handleFieldUpdate);
    form.addEventListener("change", handleFieldUpdate);

    // Si le navigateur restaure des valeurs (retour arrière), on repart proprement
    window.addEventListener("pageshow", function (event) {
      if (event.persisted) {
        setSubmitting(false);
      }
    });

    if (restartBtn) {
      restartBtn.addEventListener("click", resetFormView);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      // Empêche tout double envoi accidentel (double clic, touche Entrée répétée)
      if (isSubmitting) {
        return;
      }

      hideSubmitError();

      var firstInvalid = null;
      fieldNames.forEach(function (name) {
        var message = getError(name);
        setFieldError(name, message);
        if (message && !firstInvalid) {
          firstInvalid = field(name);
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      // Préparation des données pour Netlify Forms
      var formData = new FormData(form);
      formData.set("form-name", formConfig.name || "contact");

      var params = new URLSearchParams();
      formData.forEach(function (value, key) {
        params.append(key, value);
      });

      setSubmitting(true);

      fetch(formConfig.endpoint || "/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString()
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error("HTTP " + response.status);
          }
          return response;
        })
        .then(function () {
          // Succès réel uniquement : Netlify a répondu favorablement.
          setSubmitting(false);
          showSuccess();
        })
        .catch(function () {
          // Aucun faux succès : on affiche l'erreur et l'utilisateur peut réessayer.
          setSubmitting(false);
          showSubmitError();
        });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initContactForm);
  } else {
    initContactForm();
  }
})();
