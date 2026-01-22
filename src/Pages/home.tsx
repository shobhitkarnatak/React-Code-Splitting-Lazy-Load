import React, { Suspense } from "react";
import Banner from "../component/Banner";
import { ErrorBoundary } from "react-error-boundary";
import ErrorFallback from "../component/ErrorFallback";
const Content = React.lazy(() => import("../component/Content"));

const Home = () => {
  return (
    <div>
      <Banner />
      <ErrorBoundary FallbackComponent={ErrorFallback} onReset={() => {console.log("resetting...")}}>
       <Suspense fallback={<div>Loading...</div>}>
        <Content />
      </Suspense>
      </ErrorBoundary>
    </div>
  );
};

export default Home;
