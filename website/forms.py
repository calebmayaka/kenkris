import re

from django import forms

from .models import QuoteRequest


class QuoteRequestForm(forms.ModelForm):
    # Honeypot: hidden from people with CSS; bots that fill every field get dropped.
    website = forms.CharField(required=False, label="Leave this empty")
    service = forms.ChoiceField(
        label="Service needed",
        required=False,
        choices=[("", "Choose a service (optional)")] + QuoteRequest.Service.choices,
    )

    class Meta:
        model = QuoteRequest
        fields = ["name", "email", "phone", "service", "message"]
        labels = {"name": "Full name", "email": "Email", "phone": "Phone / WhatsApp"}
        widgets = {
            "name": forms.TextInput(attrs={"autocomplete": "name"}),
            "email": forms.EmailInput(attrs={"autocomplete": "email"}),
            "phone": forms.TextInput(attrs={"autocomplete": "tel", "inputmode": "tel",
                                            "placeholder": "e.g. 0712 345 678"}),
            "message": forms.Textarea(attrs={
                "rows": 4,
                "placeholder": "e.g. 1×40ft container of solar panels, Shenzhen to Nairobi via Mombasa, arriving mid-January",
            }),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        # We follow up by phone or WhatsApp, so a number is required.
        self.fields["phone"].required = True
        self.fields["phone"].error_messages["required"] = "Please add a phone or WhatsApp number so we can reach you."

    def clean_phone(self):
        phone = self.cleaned_data["phone"].strip()
        if len(re.sub(r"\D", "", phone)) < 7:
            raise forms.ValidationError("Please enter a valid phone number.")
        return phone

    def is_spam(self):
        return bool(self.cleaned_data.get("website"))
