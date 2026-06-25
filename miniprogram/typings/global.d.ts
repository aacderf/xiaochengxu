declare function App(options: any): void;
declare function Page(options: any): void;
declare function Component(options: any): void;
declare const wx: any;

interface IAppOption {
  globalData: {
    cloudEnabled: boolean;
    paymentEnabled: boolean;
  };
}
