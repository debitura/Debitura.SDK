# DebituraDomainModelReceiveablesInvoicesDeclaredCharges


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**total** | **float** |  | [optional] 
**interest** | **float** |  | [optional] 
**reminder_fees** | **float** |  | [optional] 
**collection_costs** | **float** |  | [optional] 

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


