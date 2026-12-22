# DebituraDomainModelReceiveablesInvoiceEconomicsFeeLine


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** |  | [optional] 
**category** | **str** |  | [optional] 
**amount** | **float** |  | [optional] 
**effective_date** | **datetime** |  | [optional] 
**recorded_at** | **datetime** |  | [optional] 
**source** | **str** |  | [optional] 
**firm_id** | **str** |  | [optional] 
**change_id** | **str** |  | [optional] 
**credits_line_id** | **str** |  | [optional] 
**replaces_line_id** | **str** |  | [optional] 
**var_from** | **datetime** |  | [optional] 
**to** | **datetime** |  | [optional] 
**remaining** | **float** |  | [optional] 
**editable** | **bool** |  | [optional] 
**collection_start_date** | **datetime** |  | [optional] 
**details** | [**DebituraDomainModelReceiveablesInvoiceEconomicsLineDetails**](DebituraDomainModelReceiveablesInvoiceEconomicsLineDetails.md) |  | [optional] 
**firm_name** | **str** |  | [optional] 
**minimum_amount** | **float** |  | [optional] 
**cancels_line_id** | **str** |  | [optional] 

## Example

```python
from debitura_debt_collection.models.debitura_domain_model_receiveables_invoice_economics_fee_line import DebituraDomainModelReceiveablesInvoiceEconomicsFeeLine

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraDomainModelReceiveablesInvoiceEconomicsFeeLine from a JSON string
debitura_domain_model_receiveables_invoice_economics_fee_line_instance = DebituraDomainModelReceiveablesInvoiceEconomicsFeeLine.from_json(json)
# print the JSON string representation of the object
print(DebituraDomainModelReceiveablesInvoiceEconomicsFeeLine.to_json())

# convert the object into a dict
debitura_domain_model_receiveables_invoice_economics_fee_line_dict = debitura_domain_model_receiveables_invoice_economics_fee_line_instance.to_dict()
# create an instance of DebituraDomainModelReceiveablesInvoiceEconomicsFeeLine from a dict
debitura_domain_model_receiveables_invoice_economics_fee_line_from_dict = DebituraDomainModelReceiveablesInvoiceEconomicsFeeLine.from_dict(debitura_domain_model_receiveables_invoice_economics_fee_line_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


