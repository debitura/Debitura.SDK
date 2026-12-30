# DebituraDomainModelReceiveablesInvoicesDeclaredCharges

Interest and fees already on the debtor's balance when the case is submitted. The collecting partner sees them as reported and decides what to record. Reporting them does not add them to the principal, the price or the claim. Leave the object out when you have nothing to report.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**total** | **float** | All reported interest and fees in the case currency, including the categories below. Greater than 0, at most two decimal places. | [optional] 
**interest** | **float** | The part of total that is interest. Leave it out when you do not know it. | [optional] 
**reminder_fees** | **float** | The part of total that is reminder or late payment fees. Leave it out when you do not know it. | [optional] 
**collection_costs** | **float** | The part of total that is earlier collection costs. Leave it out when you do not know it. | [optional] 

## Example

```python
from debitura_debt_collection.models.debitura_domain_model_receiveables_invoices_declared_charges import DebituraDomainModelReceiveablesInvoicesDeclaredCharges

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraDomainModelReceiveablesInvoicesDeclaredCharges from a JSON string
debitura_domain_model_receiveables_invoices_declared_charges_instance = DebituraDomainModelReceiveablesInvoicesDeclaredCharges.from_json(json)
# print the JSON string representation of the object
print(DebituraDomainModelReceiveablesInvoicesDeclaredCharges.to_json())

# convert the object into a dict
debitura_domain_model_receiveables_invoices_declared_charges_dict = debitura_domain_model_receiveables_invoices_declared_charges_instance.to_dict()
# create an instance of DebituraDomainModelReceiveablesInvoicesDeclaredCharges from a dict
debitura_domain_model_receiveables_invoices_declared_charges_from_dict = DebituraDomainModelReceiveablesInvoicesDeclaredCharges.from_dict(debitura_domain_model_receiveables_invoices_declared_charges_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


