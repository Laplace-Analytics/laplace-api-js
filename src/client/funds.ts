import { Client } from "./client";
import { Region } from "./collections";
import { AssetType } from "./stocks";

export enum FundType {
  STOCK_UMBRELLA_FUND = "STOCK_UMBRELLA_FUND",
  VARIABLE_UMBRELLA_FUND = "VARIABLE_UMBRELLA_FUND",
  PARTICIPATION_UMBRELLA_FUND = "PARTICIPATION_UMBRELLA_FUND",
  FLEXIBLE_UMBRELLA_FUND = "FLEXIBLE_UMBRELLA_FUND",
  FUND_BASKET_UMBRELLA_FUND = "FUND_BASKET_UMBRELLA_FUND",
  MONEY_MARKET_UMBRELLA_FUND = "MONEY_MARKET_UMBRELLA_FUND",
  PRECIOUS_METALS_UMBRELLA_FUND = "PRECIOUS_METALS_UMBRELLA_FUND",
  DEBT_INSTRUMENTS_UMBRELLA_FUND = "DEBT_INSTRUMENTS_UMBRELLA_FUND",
  MIXED_UMBRELLA_FUND = "MIXED_UMBRELLA_FUND",
  UNKNOWN_FUND_TYPE = "UNKNOWN_FUND_TYPE",
}

export enum FundStatus {
  ACTIVE = "ACTIVE",
  SUSPENDED = "SUSPENDED",
  IN_LIQUIDATION = "IN_LIQUIDATION",
  LIQUIDATED = "LIQUIDATED",
  MERGED = "MERGED",
  UNKNOWN = "UNKNOWN",
}

export interface FundStatusInfo {
  active: boolean;
  status?: FundStatus;
  statusEffectiveDate?: string;
  statusSource?: string;
}

export interface Fund {
  assetType: AssetType;
  name: string;
  symbol: string;
  active: boolean;
  managementFee: number;
  riskLevel: number;
  fundType: FundType;
  ownerSymbol: string;
  status?: FundStatus;
  statusEffectiveDate?: string;
  statusSource?: string;
}

export interface FundStats {
  yearBeta: number;
  yearStdev: number;
  ytdReturn: number;
  yearMomentum: number;
  yearlyReturn: number;
  monthlyReturn: number;
  fiveYearReturn: number;
  sixMonthReturn: number;
  threeYearReturn: number;
  threeMonthReturn: number;
  fundStatus?: FundStatusInfo;
}

export enum FundContentType {
  BIST_STOCK = "BIST_STOCK",
  OTHER_STOCK = "OTHER_STOCK",
  TURKISH_EUROBOND = "TURKISH_EUROBOND",
  FOREIGN_EUROBOND = "FOREIGN_EUROBOND",
  LOCAL_FUND = "LOCAL_FUND",
  FOREIGN_FUND = "FOREIGN_FUND",
  EXCHANGE = "EXCHANGE",
  COMMODITY = "COMMODITY",
  GOVERNMENT_BONDS = "GOVERNMENT_BONDS",
  REPO = "REPO",
  REVERSE_REPO = "REVERSE_REPO",
  PRIVATE_SECTOR_DEBT = "PRIVATE_SECTOR_DEBT",
  VIOP_CASH_GUARANTEE = "VIOP_CASH_GUARANTEE",
  DEPOSIT = "DEPOSIT",
  OTHER = "OTHER",
  UNKNOWN = "UNKNOWN",
}

export enum FundAssetCategory {
  OTHER = "OTHER",
  EQUITY = "EQUITY",
  LIQUID_DEPOSIT = "LIQUID_DEPOSIT",
  FUTURES_CASH_COLLATERAL = "FUTURES_CASH_COLLATERAL",
  INVESTMENT_FUNDS = "INVESTMENT_FUNDS",
  PARTICIPATION_ACCOUNT = "PARTICIPATION_ACCOUNT",
  PRECIOUS_METALS = "PRECIOUS_METALS",
  CORPORATE_BOND = "CORPORATE_BOND",
  CURRENCY = "CURRENCY",
  PUBLIC_EXTERNAL_DEBT_SECURITIES = "PUBLIC_EXTERNAL_DEBT_SECURITIES",
  PRIVATE_SECTOR_EXTERNAL_DEBT_SECURITIES = "PRIVATE_SECTOR_EXTERNAL_DEBT_SECURITIES",
  PUBLIC_LEASE_CERTIFICATES = "PUBLIC_LEASE_CERTIFICATES",
  PRIVATE_SECTOR_LEASE_CERTIFICATES = "PRIVATE_SECTOR_LEASE_CERTIFICATES",
  FOREIGN_EXCHANGE_TRADED_FUNDS = "FOREIGN_EXCHANGE_TRADED_FUNDS",
  PUBLIC_LEASE_CERTIFICATES_CURRENCY = "PUBLIC_LEASE_CERTIFICATES_CURRENCY",
  GOVERNMENT_BOND = "GOVERNMENT_BOND",
  PRIVATE_SECTOR_LEASE_CERTIFICATES_CURRENCY = "PRIVATE_SECTOR_LEASE_CERTIFICATES_CURRENCY",
  UNKNOWN = "UNKNOWN",
}

export interface FundAsset {
  type: FundContentType;
  symbol: string;
  wholePercentage: number;
  categoryPercentage: number;
  quantity: number | null;
  marketValue: number | null;
}

export interface FundOtherHolding {
  type: FundContentType;
  code: string;
  name?: string;
  wholePercentage: number | null;
  quantity: number | null;
  marketValue: number | null;
}

export interface FundDistribution {
  date: string;
  publishedDate?: string;
  categoryAsOfDate: string;
  holdingsPublishedDate?: string;
  periodEndDate?: string;
  categories: FundCategoryDistribution[];
  otherHoldings?: FundOtherHolding[];
  fundStatus?: FundStatusInfo;
}

export interface FundCategoryDistribution {
  category: FundAssetCategory;
  percentage: number;
  assets?: FundAsset[];
}

export enum HistoricalFundPricePeriod {
  OneWeek = "1H",
  OneMonth = "1A",
  ThreeMonth = "3A",
  OneYear = "1Y",
  ThreeYear = "3Y",
  FiveYear = "5Y",
}

export interface FundHistoricalPrice {
  aum: number;
  date: string;
  price: number;
  shareCount: number;
  investorCount: number;
}

export interface FundPrices {
  fundStatus?: FundStatusInfo;
  prices: FundHistoricalPrice[];
}

export enum FundHolderType {
  PORTFOLIO_MANAGER = "PORTFOLIO_MANAGER",
  PENSION_COMPANY = "PENSION_COMPANY",
  UNKNOWN = "UNKNOWN",
}

export enum FundOwnershipBasis {
  UNKNOWN = "UNKNOWN",
  CAPITAL = "CAPITAL",
  FREE_FLOAT = "FREE_FLOAT",
}

export interface FundMajorHolderPosition {
  symbol: string;
  issuerName: string;
  ownershipRatio: number | null;
  previousOwnershipRatio: number | null;
  ownershipBasis: FundOwnershipBasis;
  transactionDate: string | null;
}

export interface FundMajorHolderDisclosure {
  fundSymbols: string[];
  holderName: string;
  holderType: FundHolderType;
  publishedDate: string;
  disclosureIndex: number;
  kapUrl: string;
  subject: string;
  positions: FundMajorHolderPosition[];
}

export interface GetFundMajorHoldersParams {
  symbol?: string;
  stockSymbol?: string;
  page?: number;
  pageSize?: number;
}

export class FundsClient extends Client {
  /**
   * Lists funds. Without `status` every fund is listed, closed ones included;
   * with `status` only funds with that lifecycle status are listed.
   */
  async getFunds(region: Region, pageSize?: number, page?: number, status?: FundStatus): Promise<Fund[]> {
    const params = {
      region,
      ...(pageSize != null && { pageSize }),
      ...(page != null && { page }),
      ...(status != null && { status })
    }
    return this.sendRequest<Fund[]>({
      method: "GET",
      url: `/api/v1/fund`,
      params: params,
    });
  }

  async getFundStats(symbol: string, region: Region): Promise<FundStats> {
    return this.sendRequest<FundStats>({
      method: "GET",
      url: `/api/v1/fund/stats`,
      params: { symbol, region },
    });
  }

  /**
   * Returns the latest portfolio distribution report of a fund. With `date`
   * (YYYY-MM-DD) it returns the KAP report published on that day and rejects
   * with a `LaplaceHTTPError` with httpStatus 404 when none was published.
   */
  async getFundDistribution(symbol: string, region: Region, date?: string): Promise<FundDistribution> {
    return this.sendRequest<FundDistribution>({
      method: "GET",
      url: `/api/v1/fund/distribution`,
      params: { symbol, region, ...(date != null && { date }) },
    });
  }

  /** Every stored KAP portfolio distribution report of a fund, newest first. Items carry no `fundStatus`. */
  async getFundDistributionHistory(symbol: string, region: Region): Promise<FundDistribution[]> {
    return this.sendRequest<FundDistribution[]>({
      method: "GET",
      url: `/api/v1/fund/distribution/history`,
      params: { symbol, region },
    });
  }

  /**
   * KAP disclosures in which a fund founder reports the combined stake its
   * funds hold in a Borsa Istanbul company, newest first. `symbol` (fund) and
   * `stockSymbol` (stock) filter the disclosures; unset options are not sent.
   */
  async getFundMajorHolders(
    region: Region,
    options?: GetFundMajorHoldersParams
  ): Promise<FundMajorHolderDisclosure[]> {
    return this.sendRequest<FundMajorHolderDisclosure[]>({
      method: "GET",
      url: `/api/v1/fund/major-holders`,
      params: {
        region,
        ...(options?.symbol != null && { symbol: options.symbol }),
        ...(options?.stockSymbol != null && { stockSymbol: options.stockSymbol }),
        ...(options?.page != null && { page: options.page }),
        ...(options?.pageSize != null && { pageSize: options.pageSize }),
      },
    });
  }

  async getHistoricalFundPrices(
    symbol: string,
    region: Region,
    period: HistoricalFundPricePeriod
  ): Promise<FundHistoricalPrice[]> {
    return this.sendRequest<FundHistoricalPrice[]>({
      method: "GET",
      url: `/api/v1/fund/price`,
      params: { symbol, region, period },
    });
  }

  /**
   * Same prices as {@link FundsClient.getHistoricalFundPrices}, together with the fund's
   * `fundStatus`, which is omitted when the status cannot be retrieved.
   */
  async getHistoricalFundPricesV2(
    symbol: string,
    region: Region,
    period: HistoricalFundPricePeriod
  ): Promise<FundPrices> {
    return this.sendRequest<FundPrices>({
      method: "GET",
      url: `/api/v2/fund/price`,
      params: { symbol, region, period },
    });
  }
}
