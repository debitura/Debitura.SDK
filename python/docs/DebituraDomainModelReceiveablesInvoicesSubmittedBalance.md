# DebituraDomainModelReceiveablesInvoicesSubmittedBalance


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**principal** | **float** |  | [optional] 
**currency_code** | **str** |  | [optional] 
**declared_charges** | [**DebituraDomainModelReceiveablesInvoicesDeclaredCharges**](DebituraDomainModelReceiveablesInvoicesDeclaredCharges.md) |  | [optional] 
**statement_balance** | **float** |  | [optional] [readonly] 
**unclassified** | **float** |  | [optional] [readonly] 

## Example

```python
from debitura_debt_collection.models.debitura_domain_model_receiveables_invoices_submitted_balance import DebituraDomainModelReceiveablesInvoicesSubmittedBalance

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraDomainModelReceiveablesInvoicesSubmittedBalance from a JSON string
debitura_domain_model_receiveables_invoices_submitted_balance_instance = DebituraDomainModelReceiveablesInvoicesSubmittedBalance.from_json(json)
# print the JSON string representation of the object
print(DebituraDomainModelReceiveablesInvoicesSubmittedBalance.to_json())

# convert the object into a dict
debitura_domain_model_receiveables_invoices_submitted_balance_dict = debitura_domain_model_receiveables_invoices_submitted_balance_instance.to_dict()
# create an instance of DebituraDomainModelReceiveablesInvoicesSubmittedBalance from a dict
debitura_domain_model_receiveables_invoices_submitted_balance_from_dict = DebituraDomainModelReceiveablesInvoicesSubmittedBalance.from_dict(debitura_domain_model_receiveables_invoices_submitted_balance_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


