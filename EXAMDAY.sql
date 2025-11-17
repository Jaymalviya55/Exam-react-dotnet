CREATE DATABASE MedicalStore
GO
USE MedicalStore
GO
CREATE TABLE MedicineType(
Id INT IDENTITY(1,1)
NOT NULL, Name VARCHAR(100)
NOT NULL, CONSTRAINT PK_MedicineType PRIMARY KEY (Id)
)
GO
CREATE TABLE Medicine(
Id INT IDENTITY(1,1)NOT NULL,
Name VARCHAR(1000) NOT NULL,
MedicineTypeId INT NOT NULL,
Brand VARCHAR (1000) NOT NULL,
PricePerUnit MONEY NOT NULL,
TaxPercentage DECIMAL (5,2) NOT NULL,
StockQuantity INT NOT NULL,

CONSTRAINT PK_Medicine PRIMARY KEY (Id), CONSTRAINT FK_MedicineTypeMedicine FOREIGN KEY (MedicineTypeId)
REFERENCES MedicineType(Id))
GO

CREATE TABLE CustomerMedicinePurchase (
Id INT IDENTITY (1,1) NOT NULL,
CustomerName VARCHAR(1000),
SellingDate DATETIME NOT NULL,
GrandTotal MONEY NOT NULL,
CONSTRAINT PK_CustomerMedicinePurchase Primary key (id),
)
GO

CREATE TABLE CustomerMedicinePurchaseItem (
Id INT IDENTITY (1,1) NOT NULL,
CustomerMedicinesPurchaseId INT NOT NULL,
MedicineId INT NOT NULL,
Quantity INT NOT NULL,
Price MONEY NOT NULL,
DiscountPercent INT, TaxPercentage DECIMAL(5,2) NOT NULL,

CONSTRAINT PK_CustomerMedicinePurchaseItem PRIMARY KEY (Id), CONSTRAINT FK_CustomerMedicinePurchaseItemMedicine
FOREIGN KEY (MedicineId) REFERENCES Medicine(Id), CONSTRAINT FK_CustomerMedicinePurchaseItemPurchase 
FOREIGN KEY (CustomerMedicinesPurchaseId) REFERENCES CustomerMedicinePurchase(Id)
)
GO
