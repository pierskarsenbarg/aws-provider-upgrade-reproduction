import * as pulumi from "@pulumi/pulumi";
import * as aws from "@pulumi/aws";
import * as awsx from "@pulumi/awsx";

const vpc = new awsx.ec2.Vpc("old-version-vpc", {
  cidrBlock: "10.0.0.0/16",
  numberOfAvailabilityZones: 2,
  subnetSpecs: [
    {
      type: awsx.ec2.SubnetType.Public,
      name: "public-awsx-subnet",
    },
  ],
  tags: {
    name: "awsx-vpc",
  },
  natGateways: {
    strategy: "None",
  },
  subnetStrategy: awsx.ec2.SubnetAllocationStrategy.Auto,
});
