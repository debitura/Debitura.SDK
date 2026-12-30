# DebituraDomainModelReceiveablesInvoicesSubmittedBalance

The balance as it was submitted. Later corrections, recorded fees, payments and currency conversions do not change it. Returned by the preview and when you read a single case. Create responses and lists leave it out, and so does every response when no interest or fees were reported.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**principal** | **float** | The principal at submission, without the reported interest and fees. | [optional] 
**currency_code** | **str** | The case currency at submission (ISO 4217). | [optional] 
**declared_charges** | [**DebituraDomainModelReceiveablesInvoicesDeclaredCharges**](DebituraDomainModelReceiveablesInvoicesDeclaredCharges.md) |  | [optional] 
**statement_balance** | **float** | Principal plus the reported total. Not what the debtor owes on the case. | [optional] [readonly] 
**unclassified** | **float** | The part of the reported total that no category covers. | [optional] [readonly] 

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


