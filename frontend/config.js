window.APP_CONFIG = {
  "address": "0x5FbDB2315678afecb367f032d93F642f64180aa3",
  "chainId": 31337,
  "abi": {
    "_format": "hh-sol-artifact-1",
    "contractName": "TiketPameran",
    "sourceName": "contracts/TiketPameran.sol",
    "abi": [
      {
        "inputs": [],
        "stateMutability": "nonpayable",
        "type": "constructor"
      },
      {
        "inputs": [],
        "name": "AccessControlBadConfirmation",
        "type": "error"
      },
      {
        "inputs": [
          {
            "internalType": "address",
            "name": "account",
            "type": "address"
          },
          {
            "internalType": "bytes32",
            "name": "neededRole",
            "type": "bytes32"
          }
        ],
        "name": "AccessControlUnauthorizedAccount",
        "type": "error"
      },
      {
        "inputs": [
          {
            "internalType": "address",
            "name": "sender",
            "type": "address"
          },
          {
            "internalType": "uint256",
            "name": "tokenId",
            "type": "uint256"
          },
          {
            "internalType": "address",
            "name": "owner",
            "type": "address"
          }
        ],
        "name": "ERC721IncorrectOwner",
        "type": "error"
      },
      {
        "inputs": [
          {
            "internalType": "address",
            "name": "operator",
            "type": "address"
          },
          {
            "internalType": "uint256",
            "name": "tokenId",
            "type": "uint256"
          }
        ],
        "name": "ERC721InsufficientApproval",
        "type": "error"
      },
      {
        "inputs": [
          {
            "internalType": "address",
            "name": "approver",
            "type": "address"
          }
        ],
        "name": "ERC721InvalidApprover",
        "type": "error"
      },
      {
        "inputs": [
          {
            "internalType": "address",
            "name": "operator",
            "type": "address"
          }
        ],
        "name": "ERC721InvalidOperator",
        "type": "error"
      },
      {
        "inputs": [
          {
            "internalType": "address",
            "name": "owner",
            "type": "address"
          }
        ],
        "name": "ERC721InvalidOwner",
        "type": "error"
      },
      {
        "inputs": [
          {
            "internalType": "address",
            "name": "receiver",
            "type": "address"
          }
        ],
        "name": "ERC721InvalidReceiver",
        "type": "error"
      },
      {
        "inputs": [
          {
            "internalType": "address",
            "name": "sender",
            "type": "address"
          }
        ],
        "name": "ERC721InvalidSender",
        "type": "error"
      },
      {
        "inputs": [
          {
            "internalType": "uint256",
            "name": "tokenId",
            "type": "uint256"
          }
        ],
        "name": "ERC721NonexistentToken",
        "type": "error"
      },
      {
        "anonymous": false,
        "inputs": [
          {
            "indexed": true,
            "internalType": "address",
            "name": "owner",
            "type": "address"
          },
          {
            "indexed": true,
            "internalType": "address",
            "name": "approved",
            "type": "address"
          },
          {
            "indexed": true,
            "internalType": "uint256",
            "name": "tokenId",
            "type": "uint256"
          }
        ],
        "name": "Approval",
        "type": "event"
      },
      {
        "anonymous": false,
        "inputs": [
          {
            "indexed": true,
            "internalType": "address",
            "name": "owner",
            "type": "address"
          },
          {
            "indexed": true,
            "internalType": "address",
            "name": "operator",
            "type": "address"
          },
          {
            "indexed": false,
            "internalType": "bool",
            "name": "approved",
            "type": "bool"
          }
        ],
        "name": "ApprovalForAll",
        "type": "event"
      },
      {
        "anonymous": false,
        "inputs": [
          {
            "indexed": false,
            "internalType": "uint256",
            "name": "_fromTokenId",
            "type": "uint256"
          },
          {
            "indexed": false,
            "internalType": "uint256",
            "name": "_toTokenId",
            "type": "uint256"
          }
        ],
        "name": "BatchMetadataUpdate",
        "type": "event"
      },
      {
        "anonymous": false,
        "inputs": [
          {
            "indexed": true,
            "internalType": "uint256",
            "name": "eventId",
            "type": "uint256"
          },
          {
            "indexed": false,
            "internalType": "string",
            "name": "name",
            "type": "string"
          },
          {
            "indexed": false,
            "internalType": "uint256",
            "name": "quota",
            "type": "uint256"
          }
        ],
        "name": "EventCreated",
        "type": "event"
      },
      {
        "anonymous": false,
        "inputs": [
          {
            "indexed": false,
            "internalType": "uint256",
            "name": "_tokenId",
            "type": "uint256"
          }
        ],
        "name": "MetadataUpdate",
        "type": "event"
      },
      {
        "anonymous": false,
        "inputs": [
          {
            "indexed": true,
            "internalType": "bytes32",
            "name": "role",
            "type": "bytes32"
          },
          {
            "indexed": true,
            "internalType": "bytes32",
            "name": "previousAdminRole",
            "type": "bytes32"
          },
          {
            "indexed": true,
            "internalType": "bytes32",
            "name": "newAdminRole",
            "type": "bytes32"
          }
        ],
        "name": "RoleAdminChanged",
        "type": "event"
      },
      {
        "anonymous": false,
        "inputs": [
          {
            "indexed": true,
            "internalType": "bytes32",
            "name": "role",
            "type": "bytes32"
          },
          {
            "indexed": true,
            "internalType": "address",
            "name": "account",
            "type": "address"
          },
          {
            "indexed": true,
            "internalType": "address",
            "name": "sender",
            "type": "address"
          }
        ],
        "name": "RoleGranted",
        "type": "event"
      },
      {
        "anonymous": false,
        "inputs": [
          {
            "indexed": true,
            "internalType": "bytes32",
            "name": "role",
            "type": "bytes32"
          },
          {
            "indexed": true,
            "internalType": "address",
            "name": "account",
            "type": "address"
          },
          {
            "indexed": true,
            "internalType": "address",
            "name": "sender",
            "type": "address"
          }
        ],
        "name": "RoleRevoked",
        "type": "event"
      },
      {
        "anonymous": false,
        "inputs": [
          {
            "indexed": true,
            "internalType": "uint256",
            "name": "tokenId",
            "type": "uint256"
          },
          {
            "indexed": true,
            "internalType": "uint256",
            "name": "eventId",
            "type": "uint256"
          },
          {
            "indexed": true,
            "internalType": "address",
            "name": "to",
            "type": "address"
          }
        ],
        "name": "TicketIssued",
        "type": "event"
      },
      {
        "anonymous": false,
        "inputs": [
          {
            "indexed": true,
            "internalType": "uint256",
            "name": "tonkenId",
            "type": "uint256"
          },
          {
            "indexed": true,
            "internalType": "address",
            "name": "officer",
            "type": "address"
          }
        ],
        "name": "TicketUsed",
        "type": "event"
      },
      {
        "anonymous": false,
        "inputs": [
          {
            "indexed": true,
            "internalType": "address",
            "name": "from",
            "type": "address"
          },
          {
            "indexed": true,
            "internalType": "address",
            "name": "to",
            "type": "address"
          },
          {
            "indexed": true,
            "internalType": "uint256",
            "name": "tokenId",
            "type": "uint256"
          }
        ],
        "name": "Transfer",
        "type": "event"
      },
      {
        "inputs": [],
        "name": "DEFAULT_ADMIN_ROLE",
        "outputs": [
          {
            "internalType": "bytes32",
            "name": "",
            "type": "bytes32"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [],
        "name": "PANITIA_ROLE",
        "outputs": [
          {
            "internalType": "bytes32",
            "name": "",
            "type": "bytes32"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [],
        "name": "PETUGAS_ROLE",
        "outputs": [
          {
            "internalType": "bytes32",
            "name": "",
            "type": "bytes32"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "address",
            "name": "to",
            "type": "address"
          },
          {
            "internalType": "uint256",
            "name": "tokenId",
            "type": "uint256"
          }
        ],
        "name": "approve",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "address",
            "name": "owner",
            "type": "address"
          }
        ],
        "name": "balanceOf",
        "outputs": [
          {
            "internalType": "uint256",
            "name": "",
            "type": "uint256"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "uint256",
            "name": "tokenId",
            "type": "uint256"
          }
        ],
        "name": "checkIn",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "string",
            "name": "name",
            "type": "string"
          },
          {
            "internalType": "uint256",
            "name": "quota",
            "type": "uint256"
          }
        ],
        "name": "createEvent",
        "outputs": [
          {
            "internalType": "uint256",
            "name": "eventId",
            "type": "uint256"
          }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
      },
      {
        "inputs": [],
        "name": "eventCount",
        "outputs": [
          {
            "internalType": "uint256",
            "name": "",
            "type": "uint256"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "uint256",
            "name": "",
            "type": "uint256"
          }
        ],
        "name": "events_",
        "outputs": [
          {
            "internalType": "string",
            "name": "name",
            "type": "string"
          },
          {
            "internalType": "uint256",
            "name": "quota",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "issued",
            "type": "uint256"
          },
          {
            "internalType": "bool",
            "name": "exists",
            "type": "bool"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "uint256",
            "name": "tokenId",
            "type": "uint256"
          }
        ],
        "name": "getApproved",
        "outputs": [
          {
            "internalType": "address",
            "name": "",
            "type": "address"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "bytes32",
            "name": "role",
            "type": "bytes32"
          }
        ],
        "name": "getRoleAdmin",
        "outputs": [
          {
            "internalType": "bytes32",
            "name": "",
            "type": "bytes32"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "bytes32",
            "name": "role",
            "type": "bytes32"
          },
          {
            "internalType": "address",
            "name": "account",
            "type": "address"
          }
        ],
        "name": "grantRole",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "bytes32",
            "name": "role",
            "type": "bytes32"
          },
          {
            "internalType": "address",
            "name": "account",
            "type": "address"
          }
        ],
        "name": "hasRole",
        "outputs": [
          {
            "internalType": "bool",
            "name": "",
            "type": "bool"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "address",
            "name": "owner",
            "type": "address"
          },
          {
            "internalType": "address",
            "name": "operator",
            "type": "address"
          }
        ],
        "name": "isApprovedForAll",
        "outputs": [
          {
            "internalType": "bool",
            "name": "",
            "type": "bool"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "address",
            "name": "to",
            "type": "address"
          },
          {
            "internalType": "uint256",
            "name": "eventId",
            "type": "uint256"
          },
          {
            "internalType": "string",
            "name": "uri",
            "type": "string"
          }
        ],
        "name": "issueTicket",
        "outputs": [
          {
            "internalType": "uint256",
            "name": "tokenId",
            "type": "uint256"
          }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
      },
      {
        "inputs": [],
        "name": "name",
        "outputs": [
          {
            "internalType": "string",
            "name": "",
            "type": "string"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "uint256",
            "name": "tokenId",
            "type": "uint256"
          }
        ],
        "name": "ownerOf",
        "outputs": [
          {
            "internalType": "address",
            "name": "",
            "type": "address"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "bytes32",
            "name": "role",
            "type": "bytes32"
          },
          {
            "internalType": "address",
            "name": "callerConfirmation",
            "type": "address"
          }
        ],
        "name": "renounceRole",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "bytes32",
            "name": "role",
            "type": "bytes32"
          },
          {
            "internalType": "address",
            "name": "account",
            "type": "address"
          }
        ],
        "name": "revokeRole",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "address",
            "name": "from",
            "type": "address"
          },
          {
            "internalType": "address",
            "name": "to",
            "type": "address"
          },
          {
            "internalType": "uint256",
            "name": "tokenId",
            "type": "uint256"
          }
        ],
        "name": "safeTransferFrom",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "address",
            "name": "from",
            "type": "address"
          },
          {
            "internalType": "address",
            "name": "to",
            "type": "address"
          },
          {
            "internalType": "uint256",
            "name": "tokenId",
            "type": "uint256"
          },
          {
            "internalType": "bytes",
            "name": "data",
            "type": "bytes"
          }
        ],
        "name": "safeTransferFrom",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "address",
            "name": "operator",
            "type": "address"
          },
          {
            "internalType": "bool",
            "name": "approved",
            "type": "bool"
          }
        ],
        "name": "setApprovalForAll",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "bytes4",
            "name": "interfaceID",
            "type": "bytes4"
          }
        ],
        "name": "supportsInterface",
        "outputs": [
          {
            "internalType": "bool",
            "name": "",
            "type": "bool"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [],
        "name": "symbol",
        "outputs": [
          {
            "internalType": "string",
            "name": "",
            "type": "string"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "uint256",
            "name": "",
            "type": "uint256"
          }
        ],
        "name": "ticketEvent",
        "outputs": [
          {
            "internalType": "uint256",
            "name": "",
            "type": "uint256"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "uint256",
            "name": "tokenId",
            "type": "uint256"
          }
        ],
        "name": "tokenURI",
        "outputs": [
          {
            "internalType": "string",
            "name": "",
            "type": "string"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "address",
            "name": "from",
            "type": "address"
          },
          {
            "internalType": "address",
            "name": "to",
            "type": "address"
          },
          {
            "internalType": "uint256",
            "name": "tokenId",
            "type": "uint256"
          }
        ],
        "name": "transferFrom",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
      },
      {
        "inputs": [
          {
            "internalType": "uint256",
            "name": "",
            "type": "uint256"
          }
        ],
        "name": "used",
        "outputs": [
          {
            "internalType": "bool",
            "name": "",
            "type": "bool"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      }
    ],
    "bytecode": "0x608060405234801561001057600080fd5b506040518060400160405280601b81526020017f54696b657420506f6c6e656420426572756e6a756b204b6172796100000000008152506040518060400160405280600381526020017f42504b0000000000000000000000000000000000000000000000000000000000815250816000908161008c91906104aa565b50806001908161009c91906104aa565b5050506100b26000801b336100e960201b60201c565b506100e37f8002c170c1be84991ad60f59dfb1235b356e8426a8e86f01f440260f93682421336100e960201b60201c565b5061057c565b60006100fb83836101e760201b60201c565b6101dc5760016007600085815260200190815260200160002060000160008473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060006101000a81548160ff02191690831515021790555061017961025260201b60201c565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847f2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d60405160405180910390a4600190506101e1565b600090505b92915050565b60006007600084815260200190815260200160002060000160008373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060009054906101000a900460ff16905092915050565b600033905090565b600081519050919050565b7f4e487b7100000000000000000000000000000000000000000000000000000000600052604160045260246000fd5b7f4e487b7100000000000000000000000000000000000000000000000000000000600052602260045260246000fd5b600060028204905060018216806102db57607f821691505b6020821081036102ee576102ed610294565b5b50919050565b60008190508160005260206000209050919050565b60006020601f8301049050919050565b600082821b905092915050565b6000600883026103567fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff82610319565b6103608683610319565b95508019841693508086168417925050509392505050565b6000819050919050565b6000819050919050565b60006103a76103a261039d84610378565b610382565b610378565b9050919050565b6000819050919050565b6103c18361038c565b6103d56103cd826103ae565b848454610326565b825550505050565b600090565b6103ea6103dd565b6103f58184846103b8565b505050565b5b818110156104195761040e6000826103e2565b6001810190506103fb565b5050565b601f82111561045e5761042f816102f4565b61043884610309565b81016020851015610447578190505b61045b61045385610309565b8301826103fa565b50505b505050565b600082821c905092915050565b600061048160001984600802610463565b1980831691505092915050565b600061049a8383610470565b9150826002028217905092915050565b6104b38261025a565b67ffffffffffffffff8111156104cc576104cb610265565b5b6104d682546102c3565b6104e182828561041d565b600060209050601f8311600181146105145760008415610502578287015190505b61050c858261048e565b865550610574565b601f198416610522866102f4565b60005b8281101561054a57848901518255600182019150602085019450602081019050610525565b868310156105675784890151610563601f891682610470565b8355505b6001600288020188555050505b505050505050565b6135c88061058b6000396000f3fe608060405234801561001057600080fd5b50600436106101c45760003560e01c806370a08231116100f9578063a22cb46511610097578063c87b56dd11610071578063c87b56dd14610554578063d547741f14610584578063e95a644f146105a0578063e985e9c5146105bc576101c4565b8063a22cb465146104ec578063b88d4fde14610508578063c20b324d14610524576101c4565b806391d14854116100d357806391d148541461045057806395d89b41146104805780639a4d43851461049e578063a217fddf146104ce576101c4565b806370a08231146103e457806371be2e4a1461041457806379b536d914610432576101c4565b80632f2ff15d116101665780633b80b6ff116101405780633b80b6ff1461033557806342842e0e146103655780634c13fd74146103815780636352211e146103b4576101c4565b80632f2ff15d146102df57806331e4df4a146102fb57806336568abe14610319576101c4565b8063081812fc116101a2578063081812fc14610247578063095ea7b31461027757806323b872dd14610293578063248a9ca3146102af576101c4565b806301ffc9a7146101c9578063020fe6e5146101f957806306fdde0314610229575b600080fd5b6101e360048036038101906101de919061258c565b6105ec565b6040516101f091906125d4565b60405180910390f35b610213600480360381019061020e9190612625565b6105fe565b60405161022091906125d4565b60405180910390f35b61023161061e565b60405161023e91906126e2565b60405180910390f35b610261600480360381019061025c9190612625565b6106b0565b60405161026e9190612745565b60405180910390f35b610291600480360381019061028c919061278c565b6106cc565b005b6102ad60048036038101906102a891906127cc565b6106e2565b005b6102c960048036038101906102c49190612855565b6107e4565b6040516102d69190612891565b60405180910390f35b6102f960048036038101906102f491906128ac565b610804565b005b610303610826565b6040516103109190612891565b60405180910390f35b610333600480360381019061032e91906128ac565b61084a565b005b61034f600480360381019061034a9190612951565b6108c5565b60405161035c91906129d4565b60405180910390f35b61037f600480360381019061037a91906127cc565b610b04565b005b61039b60048036038101906103969190612625565b610b24565b6040516103ab94939291906129ef565b60405180910390f35b6103ce60048036038101906103c99190612625565b610be9565b6040516103db9190612745565b60405180910390f35b6103fe60048036038101906103f99190612a3b565b610bfb565b60405161040b91906129d4565b60405180910390f35b61041c610cb5565b60405161042991906129d4565b60405180910390f35b61043a610cbb565b6040516104479190612891565b60405180910390f35b61046a600480360381019061046591906128ac565b610cdf565b60405161047791906125d4565b60405180910390f35b610488610d4a565b60405161049591906126e2565b60405180910390f35b6104b860048036038101906104b39190612a68565b610ddc565b6040516104c591906129d4565b60405180910390f35b6104d6610fb5565b6040516104e39190612891565b60405180910390f35b61050660048036038101906105019190612af4565b610fbc565b005b610522600480360381019061051d9190612c64565b610fd2565b005b61053e60048036038101906105399190612625565b610fef565b60405161054b91906129d4565b60405180910390f35b61056e60048036038101906105699190612625565b611007565b60405161057b91906126e2565b60405180910390f35b61059e600480360381019061059991906128ac565b61111a565b005b6105ba60048036038101906105b59190612625565b61113c565b005b6105d660048036038101906105d19190612ce7565b611245565b6040516105e391906125d4565b60405180910390f35b60006105f7826112d9565b9050919050565b600c6020528060005260406000206000915054906101000a900460ff1681565b60606000805461062d90612d56565b80601f016020809104026020016040519081016040528092919081815260200182805461065990612d56565b80156106a65780601f1061067b576101008083540402835291602001916106a6565b820191906000526020600020905b81548152906001019060200180831161068957829003601f168201915b5050505050905090565b60006106bb82611353565b506106c5826113db565b9050919050565b6106de82826106d9611418565b611420565b5050565b600073ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16036107545760006040517f64a0ae9200000000000000000000000000000000000000000000000000000000815260040161074b9190612745565b60405180910390fd5b60006107688383610763611418565b611432565b90508373ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff16146107de578382826040517f64283d7b0000000000000000000000000000000000000000000000000000000081526004016107d593929190612d87565b60405180910390fd5b50505050565b600060076000838152602001908152602001600020600101549050919050565b61080d826107e4565b6108168161164c565b6108208383611660565b50505050565b7f8002c170c1be84991ad60f59dfb1235b356e8426a8e86f01f440260f9368242181565b610852611418565b73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff16146108b6576040517f6697b23200000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6108c08282611752565b505050565b60007f8002c170c1be84991ad60f59dfb1235b356e8426a8e86f01f440260f936824216108f18161164c565b600073ffffffffffffffffffffffffffffffffffffffff168673ffffffffffffffffffffffffffffffffffffffff1603610960576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161095790612e0a565b60405180910390fd5b6000600a600087815260200190815260200160002090508060030160009054906101000a900460ff166109c8576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016109bf90612e76565b60405180910390fd5b8060010154816002015410610a12576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610a0990612ee2565b60405180910390fd5b6001816002016000828254610a279190612f31565b92505081905550600960008154610a3d90612f65565b919050819055925085600b600085815260200190815260200160002081905550610a678784611845565b610ab58386868080601f016020809104026020016040519081016040528093929190818152602001838380828437600081840152601f19601f82011690508083019250505050505050611863565b8673ffffffffffffffffffffffffffffffffffffffff1686847f85ac3e2a3d912eb02b05eed3314cf5d36994d8c7ea35900c0b9046971aab351460405160405180910390a45050949350505050565b610b1f83838360405180602001604052806000815250610fd2565b505050565b600a602052806000526040600020600091509050806000018054610b4790612d56565b80601f0160208091040260200160405190810160405280929190818152602001828054610b7390612d56565b8015610bc05780601f10610b9557610100808354040283529160200191610bc0565b820191906000526020600020905b815481529060010190602001808311610ba357829003601f168201915b5050505050908060010154908060020154908060030160009054906101000a900460ff16905084565b6000610bf482611353565b9050919050565b60008073ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1603610c6e5760006040517f89c62b64000000000000000000000000000000000000000000000000000000008152600401610c659190612745565b60405180910390fd5b600360008373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff168152602001908152602001600020549050919050565b60085481565b7f9f50b6bf7811844eb668d820571bb0ae7fba12fc4b63a72bfad49b1bbf4fbe0c81565b60006007600084815260200190815260200160002060000160008373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060009054906101000a900460ff16905092915050565b606060018054610d5990612d56565b80601f0160208091040260200160405190810160405280929190818152602001828054610d8590612d56565b8015610dd25780601f10610da757610100808354040283529160200191610dd2565b820191906000526020600020905b815481529060010190602001808311610db557829003601f168201915b5050505050905090565b60007f8002c170c1be84991ad60f59dfb1235b356e8426a8e86f01f440260f93682421610e088161164c565b60008585905011610e4e576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610e4590612ff9565b60405180910390fd5b60008311610e91576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610e8890613065565b60405180910390fd5b600860008154610ea090612f65565b9190508190559150604051806080016040528086868080601f016020809104026020016040519081016040528093929190818152602001838380828437600081840152601f19601f8201169050808301925050505050505081526020018481526020016000815260200160011515815250600a60008481526020019081526020016000206000820151816000019081610f399190613231565b50602082015181600101556040820151816002015560608201518160030160006101000a81548160ff021916908315150217905550905050817fee37bb5143a14810f72e86fce895be08e16090409d2e18f79b308995e39b73d4868686604051610fa593929190613330565b60405180910390a2509392505050565b6000801b81565b610fce610fc7611418565b83836118bf565b5050565b610fdd8484846106e2565b610fe984848484611a2e565b50505050565b600b6020528060005260406000206000915090505481565b606061101282611353565b50600060066000848152602001908152602001600020805461103390612d56565b80601f016020809104026020016040519081016040528092919081815260200182805461105f90612d56565b80156110ac5780601f10611081576101008083540402835291602001916110ac565b820191906000526020600020905b81548152906001019060200180831161108f57829003601f168201915b5050505050905060006110bd611be5565b905060008151036110d2578192505050611115565b6000825111156111075780826040516020016110ef92919061339e565b60405160208183030381529060405292505050611115565b61111084611bfc565b925050505b919050565b611123826107e4565b61112c8161164c565b6111368383611752565b50505050565b7f9f50b6bf7811844eb668d820571bb0ae7fba12fc4b63a72bfad49b1bbf4fbe0c6111668161164c565b61116f82611353565b50600c600083815260200190815260200160002060009054906101000a900460ff16156111d1576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016111c89061340e565b60405180910390fd5b6001600c600084815260200190815260200160002060006101000a81548160ff0219169083151502179055503373ffffffffffffffffffffffffffffffffffffffff16827f07c2221c844690cb15e32907258d38446cd4a17bc9b84e2069cd955615d547fd60405160405180910390a35050565b6000600560008473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060008373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060009054906101000a900460ff16905092915050565b60007f7965db0b000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916148061134c575061134b82611c65565b5b9050919050565b60008061135f83611cc6565b9050600073ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff16036113d257826040517f7e2732890000000000000000000000000000000000000000000000000000000081526004016113c991906129d4565b60405180910390fd5b80915050919050565b60006004600083815260200190815260200160002060009054906101000a900473ffffffffffffffffffffffffffffffffffffffff169050919050565b600033905090565b61142d8383836001611d03565b505050565b60008061143e84611cc6565b9050600073ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff16146114805761147f818486611ec8565b5b600073ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff1614611511576114c2600085600080611d03565b6001600360008373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff168152602001908152602001600020600082825403925050819055505b600073ffffffffffffffffffffffffffffffffffffffff168573ffffffffffffffffffffffffffffffffffffffff1614611594576001600360008773ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff168152602001908152602001600020600082825401925050819055505b846002600086815260200190815260200160002060006101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff160217905550838573ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff167fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef60405160405180910390a4809150509392505050565b61165d81611658611418565b611f8c565b50565b600061166c8383610cdf565b6117475760016007600085815260200190815260200160002060000160008473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060006101000a81548160ff0219169083151502179055506116e4611418565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847f2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d60405160405180910390a46001905061174c565b600090505b92915050565b600061175e8383610cdf565b1561183a5760006007600085815260200190815260200160002060000160008473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060006101000a81548160ff0219169083151502179055506117d7611418565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847ff6391f5c32d9c69d2a47ea670b442974b53935d1edc7fd64eb21e047a839171b60405160405180910390a46001905061183f565b600090505b92915050565b61185f828260405180602001604052806000815250611fdd565b5050565b806006600084815260200190815260200160002090816118839190613231565b507ff8e1a15aba9398e019f0b49df1a4fde98ee17ae345cb5f6b5e2c27f5033e8ce7826040516118b391906129d4565b60405180910390a15050565b600073ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff160361193057816040517f5b08ba180000000000000000000000000000000000000000000000000000000081526004016119279190612745565b60405180910390fd5b80600560008573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060008473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060006101000a81548160ff0219169083151502179055508173ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff167f17307eab39ab6107e8899845ad3d59bd9653f200f220920489ca2b5937696c3183604051611a2191906125d4565b60405180910390a3505050565b60008373ffffffffffffffffffffffffffffffffffffffff163b1115611bdf578273ffffffffffffffffffffffffffffffffffffffff1663150b7a02611a72611418565b8685856040518563ffffffff1660e01b8152600401611a949493929190613483565b6020604051808303816000875af1925050508015611ad057506040513d601f19601f82011682018060405250810190611acd91906134e4565b60015b611b54573d8060008114611b00576040519150601f19603f3d011682016040523d82523d6000602084013e611b05565b606091505b506000815103611b4c57836040517f64a0ae92000000000000000000000000000000000000000000000000000000008152600401611b439190612745565b60405180910390fd5b805181602001fd5b63150b7a0260e01b7bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916817bffffffffffffffffffffffffffffffffffffffffffffffffffffffff191614611bdd57836040517f64a0ae92000000000000000000000000000000000000000000000000000000008152600401611bd49190612745565b60405180910390fd5b505b50505050565b606060405180602001604052806000815250905090565b6060611c0782611353565b506000611c12611be5565b90506000815111611c325760405180602001604052806000815250611c5d565b80611c3c84611ff9565b604051602001611c4d92919061339e565b6040516020818303038152906040525b915050919050565b6000634906490660e01b7bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff19161480611cbf5750611cbe826120c7565b5b9050919050565b60006002600083815260200190815260200160002060009054906101000a900473ffffffffffffffffffffffffffffffffffffffff169050919050565b8080611d3c5750600073ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1614155b15611e70576000611d4c84611353565b9050600073ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1614158015611db757508273ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff1614155b8015611dca5750611dc88184611245565b155b15611e0c57826040517fa9fbf51f000000000000000000000000000000000000000000000000000000008152600401611e039190612745565b60405180910390fd5b8115611e6e57838573ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff167f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b92560405160405180910390a45b505b836004600085815260200190815260200160002060006101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff16021790555050505050565b611ed38383836121a9565b611f8757600073ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1603611f4857806040517f7e273289000000000000000000000000000000000000000000000000000000008152600401611f3f91906129d4565b60405180910390fd5b81816040517f177e802f000000000000000000000000000000000000000000000000000000008152600401611f7e929190613511565b60405180910390fd5b505050565b611f968282610cdf565b611fd95780826040517fe2517d3f000000000000000000000000000000000000000000000000000000008152600401611fd092919061353a565b60405180910390fd5b5050565b611fe7838361226a565b611ff46000848484611a2e565b505050565b60606000600161200884612363565b01905060008167ffffffffffffffff81111561202757612026612b39565b5b6040519080825280601f01601f1916602001820160405280156120595781602001600182028036833780820191505090505b509050600082602001820190505b6001156120bc578080600190039150507f3031323334353637383961626364656600000000000000000000000000000000600a86061a8153600a85816120b0576120af613563565b5b04945060008503612067575b819350505050919050565b60007f80ac58cd000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916148061219257507f5b5e139f000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916145b806121a257506121a1826124b6565b5b9050919050565b60008073ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff161415801561226157508273ffffffffffffffffffffffffffffffffffffffff168473ffffffffffffffffffffffffffffffffffffffff16148061222257506122218484611245565b5b8061226057508273ffffffffffffffffffffffffffffffffffffffff16612248836113db565b73ffffffffffffffffffffffffffffffffffffffff16145b5b90509392505050565b600073ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16036122dc5760006040517f64a0ae920000000000000000000000000000000000000000000000000000000081526004016122d39190612745565b60405180910390fd5b60006122ea83836000611432565b9050600073ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff161461235e5760006040517f73c6ac6e0000000000000000000000000000000000000000000000000000000081526004016123559190612745565b60405180910390fd5b505050565b600080600090507a184f03e93ff9f4daa797ed6e38ed64bf6a1f01000000000000000083106123c1577a184f03e93ff9f4daa797ed6e38ed64bf6a1f01000000000000000083816123b7576123b6613563565b5b0492506040810190505b6d04ee2d6d415b85acef810000000083106123fe576d04ee2d6d415b85acef810000000083816123f4576123f3613563565b5b0492506020810190505b662386f26fc10000831061242d57662386f26fc10000838161242357612422613563565b5b0492506010810190505b6305f5e1008310612456576305f5e100838161244c5761244b613563565b5b0492506008810190505b612710831061247b57612710838161247157612470613563565b5b0492506004810190505b6064831061249e576064838161249457612493613563565b5b0492506002810190505b600a83106124ad576001810190505b80915050919050565b60007f01ffc9a7000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916149050919050565b6000604051905090565b600080fd5b600080fd5b60007fffffffff0000000000000000000000000000000000000000000000000000000082169050919050565b61256981612534565b811461257457600080fd5b50565b60008135905061258681612560565b92915050565b6000602082840312156125a2576125a161252a565b5b60006125b084828501612577565b91505092915050565b60008115159050919050565b6125ce816125b9565b82525050565b60006020820190506125e960008301846125c5565b92915050565b6000819050919050565b612602816125ef565b811461260d57600080fd5b50565b60008135905061261f816125f9565b92915050565b60006020828403121561263b5761263a61252a565b5b600061264984828501612610565b91505092915050565b600081519050919050565b600082825260208201905092915050565b60005b8381101561268c578082015181840152602081019050612671565b60008484015250505050565b6000601f19601f8301169050919050565b60006126b482612652565b6126be818561265d565b93506126ce81856020860161266e565b6126d781612698565b840191505092915050565b600060208201905081810360008301526126fc81846126a9565b905092915050565b600073ffffffffffffffffffffffffffffffffffffffff82169050919050565b600061272f82612704565b9050919050565b61273f81612724565b82525050565b600060208201905061275a6000830184612736565b92915050565b61276981612724565b811461277457600080fd5b50565b60008135905061278681612760565b92915050565b600080604083850312156127a3576127a261252a565b5b60006127b185828601612777565b92505060206127c285828601612610565b9150509250929050565b6000806000606084860312156127e5576127e461252a565b5b60006127f386828701612777565b935050602061280486828701612777565b925050604061281586828701612610565b9150509250925092565b6000819050919050565b6128328161281f565b811461283d57600080fd5b50565b60008135905061284f81612829565b92915050565b60006020828403121561286b5761286a61252a565b5b600061287984828501612840565b91505092915050565b61288b8161281f565b82525050565b60006020820190506128a66000830184612882565b92915050565b600080604083850312156128c3576128c261252a565b5b60006128d185828601612840565b92505060206128e285828601612777565b9150509250929050565b600080fd5b600080fd5b600080fd5b60008083601f840112612911576129106128ec565b5b8235905067ffffffffffffffff81111561292e5761292d6128f1565b5b60208301915083600182028301111561294a576129496128f6565b5b9250929050565b6000806000806060858703121561296b5761296a61252a565b5b600061297987828801612777565b945050602061298a87828801612610565b935050604085013567ffffffffffffffff8111156129ab576129aa61252f565b5b6129b7878288016128fb565b925092505092959194509250565b6129ce816125ef565b82525050565b60006020820190506129e960008301846129c5565b92915050565b60006080820190508181036000830152612a0981876126a9565b9050612a1860208301866129c5565b612a2560408301856129c5565b612a3260608301846125c5565b95945050505050565b600060208284031215612a5157612a5061252a565b5b6000612a5f84828501612777565b91505092915050565b600080600060408486031215612a8157612a8061252a565b5b600084013567ffffffffffffffff811115612a9f57612a9e61252f565b5b612aab868287016128fb565b93509350506020612abe86828701612610565b9150509250925092565b612ad1816125b9565b8114612adc57600080fd5b50565b600081359050612aee81612ac8565b92915050565b60008060408385031215612b0b57612b0a61252a565b5b6000612b1985828601612777565b9250506020612b2a85828601612adf565b9150509250929050565b600080fd5b7f4e487b7100000000000000000000000000000000000000000000000000000000600052604160045260246000fd5b612b7182612698565b810181811067ffffffffffffffff82111715612b9057612b8f612b39565b5b80604052505050565b6000612ba3612520565b9050612baf8282612b68565b919050565b600067ffffffffffffffff821115612bcf57612bce612b39565b5b612bd882612698565b9050602081019050919050565b82818337600083830152505050565b6000612c07612c0284612bb4565b612b99565b905082815260208101848484011115612c2357612c22612b34565b5b612c2e848285612be5565b509392505050565b600082601f830112612c4b57612c4a6128ec565b5b8135612c5b848260208601612bf4565b91505092915050565b60008060008060808587031215612c7e57612c7d61252a565b5b6000612c8c87828801612777565b9450506020612c9d87828801612777565b9350506040612cae87828801612610565b925050606085013567ffffffffffffffff811115612ccf57612cce61252f565b5b612cdb87828801612c36565b91505092959194509250565b60008060408385031215612cfe57612cfd61252a565b5b6000612d0c85828601612777565b9250506020612d1d85828601612777565b9150509250929050565b7f4e487b7100000000000000000000000000000000000000000000000000000000600052602260045260246000fd5b60006002820490506001821680612d6e57607f821691505b602082108103612d8157612d80612d27565b5b50919050565b6000606082019050612d9c6000830186612736565b612da960208301856129c5565b612db66040830184612736565b949350505050565b7f50656e6572696d6120746964616b2076616c6964000000000000000000000000600082015250565b6000612df460148361265d565b9150612dff82612dbe565b602082019050919050565b60006020820190508181036000830152612e2381612de7565b9050919050565b7f5a6f6e6120746964616b20646974656d756b616e000000000000000000000000600082015250565b6000612e6060148361265d565b9150612e6b82612e2a565b602082019050919050565b60006020820190508181036000830152612e8f81612e53565b9050919050565b7f4b756f7461206861626973000000000000000000000000000000000000000000600082015250565b6000612ecc600b8361265d565b9150612ed782612e96565b602082019050919050565b60006020820190508181036000830152612efb81612ebf565b9050919050565b7f4e487b7100000000000000000000000000000000000000000000000000000000600052601160045260246000fd5b6000612f3c826125ef565b9150612f47836125ef565b9250828201905080821115612f5f57612f5e612f02565b5b92915050565b6000612f70826125ef565b91507fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff8203612fa257612fa1612f02565b5b600182019050919050565b7f4e616d61206b6f736f6e67000000000000000000000000000000000000000000600082015250565b6000612fe3600b8361265d565b9150612fee82612fad565b602082019050919050565b6000602082019050818103600083015261301281612fd6565b9050919050565b7f4b756f7461206861727573206c65626968206461726920300000000000000000600082015250565b600061304f60188361265d565b915061305a82613019565b602082019050919050565b6000602082019050818103600083015261307e81613042565b9050919050565b60008190508160005260206000209050919050565b60006020601f8301049050919050565b600082821b905092915050565b6000600883026130e77fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff826130aa565b6130f186836130aa565b95508019841693508086168417925050509392505050565b6000819050919050565b600061312e613129613124846125ef565b613109565b6125ef565b9050919050565b6000819050919050565b61314883613113565b61315c61315482613135565b8484546130b7565b825550505050565b600090565b613171613164565b61317c81848461313f565b505050565b5b818110156131a057613195600082613169565b600181019050613182565b5050565b601f8211156131e5576131b681613085565b6131bf8461309a565b810160208510156131ce578190505b6131e26131da8561309a565b830182613181565b50505b505050565b600082821c905092915050565b6000613208600019846008026131ea565b1980831691505092915050565b600061322183836131f7565b9150826002028217905092915050565b61323a82612652565b67ffffffffffffffff81111561325357613252612b39565b5b61325d8254612d56565b6132688282856131a4565b600060209050601f83116001811461329b5760008415613289578287015190505b6132938582613215565b8655506132fb565b601f1984166132a986613085565b60005b828110156132d1578489015182556001820191506020850194506020810190506132ac565b868310156132ee57848901516132ea601f8916826131f7565b8355505b6001600288020188555050505b505050505050565b600061330f838561265d565b935061331c838584612be5565b61332583612698565b840190509392505050565b6000604082019050818103600083015261334b818587613303565b905061335a60208301846129c5565b949350505050565b600081905092915050565b600061337882612652565b6133828185613362565b935061339281856020860161266e565b80840191505092915050565b60006133aa828561336d565b91506133b6828461336d565b91508190509392505050565b7f54696b657420737564616820646970616b616900000000000000000000000000600082015250565b60006133f860138361265d565b9150613403826133c2565b602082019050919050565b60006020820190508181036000830152613427816133eb565b9050919050565b600081519050919050565b600082825260208201905092915050565b60006134558261342e565b61345f8185613439565b935061346f81856020860161266e565b61347881612698565b840191505092915050565b60006080820190506134986000830187612736565b6134a56020830186612736565b6134b260408301856129c5565b81810360608301526134c4818461344a565b905095945050505050565b6000815190506134de81612560565b92915050565b6000602082840312156134fa576134f961252a565b5b6000613508848285016134cf565b91505092915050565b60006040820190506135266000830185612736565b61353360208301846129c5565b9392505050565b600060408201905061354f6000830185612736565b61355c6020830184612882565b9392505050565b7f4e487b7100000000000000000000000000000000000000000000000000000000600052601260045260246000fdfea2646970667358221220a1eb861493eb621eb5c093664ac77609c9bfaf9a57a18824f4ea8c379d291ceb64736f6c634300081c0033",
    "deployedBytecode": "0x608060405234801561001057600080fd5b50600436106101c45760003560e01c806370a08231116100f9578063a22cb46511610097578063c87b56dd11610071578063c87b56dd14610554578063d547741f14610584578063e95a644f146105a0578063e985e9c5146105bc576101c4565b8063a22cb465146104ec578063b88d4fde14610508578063c20b324d14610524576101c4565b806391d14854116100d357806391d148541461045057806395d89b41146104805780639a4d43851461049e578063a217fddf146104ce576101c4565b806370a08231146103e457806371be2e4a1461041457806379b536d914610432576101c4565b80632f2ff15d116101665780633b80b6ff116101405780633b80b6ff1461033557806342842e0e146103655780634c13fd74146103815780636352211e146103b4576101c4565b80632f2ff15d146102df57806331e4df4a146102fb57806336568abe14610319576101c4565b8063081812fc116101a2578063081812fc14610247578063095ea7b31461027757806323b872dd14610293578063248a9ca3146102af576101c4565b806301ffc9a7146101c9578063020fe6e5146101f957806306fdde0314610229575b600080fd5b6101e360048036038101906101de919061258c565b6105ec565b6040516101f091906125d4565b60405180910390f35b610213600480360381019061020e9190612625565b6105fe565b60405161022091906125d4565b60405180910390f35b61023161061e565b60405161023e91906126e2565b60405180910390f35b610261600480360381019061025c9190612625565b6106b0565b60405161026e9190612745565b60405180910390f35b610291600480360381019061028c919061278c565b6106cc565b005b6102ad60048036038101906102a891906127cc565b6106e2565b005b6102c960048036038101906102c49190612855565b6107e4565b6040516102d69190612891565b60405180910390f35b6102f960048036038101906102f491906128ac565b610804565b005b610303610826565b6040516103109190612891565b60405180910390f35b610333600480360381019061032e91906128ac565b61084a565b005b61034f600480360381019061034a9190612951565b6108c5565b60405161035c91906129d4565b60405180910390f35b61037f600480360381019061037a91906127cc565b610b04565b005b61039b60048036038101906103969190612625565b610b24565b6040516103ab94939291906129ef565b60405180910390f35b6103ce60048036038101906103c99190612625565b610be9565b6040516103db9190612745565b60405180910390f35b6103fe60048036038101906103f99190612a3b565b610bfb565b60405161040b91906129d4565b60405180910390f35b61041c610cb5565b60405161042991906129d4565b60405180910390f35b61043a610cbb565b6040516104479190612891565b60405180910390f35b61046a600480360381019061046591906128ac565b610cdf565b60405161047791906125d4565b60405180910390f35b610488610d4a565b60405161049591906126e2565b60405180910390f35b6104b860048036038101906104b39190612a68565b610ddc565b6040516104c591906129d4565b60405180910390f35b6104d6610fb5565b6040516104e39190612891565b60405180910390f35b61050660048036038101906105019190612af4565b610fbc565b005b610522600480360381019061051d9190612c64565b610fd2565b005b61053e60048036038101906105399190612625565b610fef565b60405161054b91906129d4565b60405180910390f35b61056e60048036038101906105699190612625565b611007565b60405161057b91906126e2565b60405180910390f35b61059e600480360381019061059991906128ac565b61111a565b005b6105ba60048036038101906105b59190612625565b61113c565b005b6105d660048036038101906105d19190612ce7565b611245565b6040516105e391906125d4565b60405180910390f35b60006105f7826112d9565b9050919050565b600c6020528060005260406000206000915054906101000a900460ff1681565b60606000805461062d90612d56565b80601f016020809104026020016040519081016040528092919081815260200182805461065990612d56565b80156106a65780601f1061067b576101008083540402835291602001916106a6565b820191906000526020600020905b81548152906001019060200180831161068957829003601f168201915b5050505050905090565b60006106bb82611353565b506106c5826113db565b9050919050565b6106de82826106d9611418565b611420565b5050565b600073ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16036107545760006040517f64a0ae9200000000000000000000000000000000000000000000000000000000815260040161074b9190612745565b60405180910390fd5b60006107688383610763611418565b611432565b90508373ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff16146107de578382826040517f64283d7b0000000000000000000000000000000000000000000000000000000081526004016107d593929190612d87565b60405180910390fd5b50505050565b600060076000838152602001908152602001600020600101549050919050565b61080d826107e4565b6108168161164c565b6108208383611660565b50505050565b7f8002c170c1be84991ad60f59dfb1235b356e8426a8e86f01f440260f9368242181565b610852611418565b73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff16146108b6576040517f6697b23200000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6108c08282611752565b505050565b60007f8002c170c1be84991ad60f59dfb1235b356e8426a8e86f01f440260f936824216108f18161164c565b600073ffffffffffffffffffffffffffffffffffffffff168673ffffffffffffffffffffffffffffffffffffffff1603610960576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161095790612e0a565b60405180910390fd5b6000600a600087815260200190815260200160002090508060030160009054906101000a900460ff166109c8576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016109bf90612e76565b60405180910390fd5b8060010154816002015410610a12576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610a0990612ee2565b60405180910390fd5b6001816002016000828254610a279190612f31565b92505081905550600960008154610a3d90612f65565b919050819055925085600b600085815260200190815260200160002081905550610a678784611845565b610ab58386868080601f016020809104026020016040519081016040528093929190818152602001838380828437600081840152601f19601f82011690508083019250505050505050611863565b8673ffffffffffffffffffffffffffffffffffffffff1686847f85ac3e2a3d912eb02b05eed3314cf5d36994d8c7ea35900c0b9046971aab351460405160405180910390a45050949350505050565b610b1f83838360405180602001604052806000815250610fd2565b505050565b600a602052806000526040600020600091509050806000018054610b4790612d56565b80601f0160208091040260200160405190810160405280929190818152602001828054610b7390612d56565b8015610bc05780601f10610b9557610100808354040283529160200191610bc0565b820191906000526020600020905b815481529060010190602001808311610ba357829003601f168201915b5050505050908060010154908060020154908060030160009054906101000a900460ff16905084565b6000610bf482611353565b9050919050565b60008073ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1603610c6e5760006040517f89c62b64000000000000000000000000000000000000000000000000000000008152600401610c659190612745565b60405180910390fd5b600360008373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff168152602001908152602001600020549050919050565b60085481565b7f9f50b6bf7811844eb668d820571bb0ae7fba12fc4b63a72bfad49b1bbf4fbe0c81565b60006007600084815260200190815260200160002060000160008373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060009054906101000a900460ff16905092915050565b606060018054610d5990612d56565b80601f0160208091040260200160405190810160405280929190818152602001828054610d8590612d56565b8015610dd25780601f10610da757610100808354040283529160200191610dd2565b820191906000526020600020905b815481529060010190602001808311610db557829003601f168201915b5050505050905090565b60007f8002c170c1be84991ad60f59dfb1235b356e8426a8e86f01f440260f93682421610e088161164c565b60008585905011610e4e576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610e4590612ff9565b60405180910390fd5b60008311610e91576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610e8890613065565b60405180910390fd5b600860008154610ea090612f65565b9190508190559150604051806080016040528086868080601f016020809104026020016040519081016040528093929190818152602001838380828437600081840152601f19601f8201169050808301925050505050505081526020018481526020016000815260200160011515815250600a60008481526020019081526020016000206000820151816000019081610f399190613231565b50602082015181600101556040820151816002015560608201518160030160006101000a81548160ff021916908315150217905550905050817fee37bb5143a14810f72e86fce895be08e16090409d2e18f79b308995e39b73d4868686604051610fa593929190613330565b60405180910390a2509392505050565b6000801b81565b610fce610fc7611418565b83836118bf565b5050565b610fdd8484846106e2565b610fe984848484611a2e565b50505050565b600b6020528060005260406000206000915090505481565b606061101282611353565b50600060066000848152602001908152602001600020805461103390612d56565b80601f016020809104026020016040519081016040528092919081815260200182805461105f90612d56565b80156110ac5780601f10611081576101008083540402835291602001916110ac565b820191906000526020600020905b81548152906001019060200180831161108f57829003601f168201915b5050505050905060006110bd611be5565b905060008151036110d2578192505050611115565b6000825111156111075780826040516020016110ef92919061339e565b60405160208183030381529060405292505050611115565b61111084611bfc565b925050505b919050565b611123826107e4565b61112c8161164c565b6111368383611752565b50505050565b7f9f50b6bf7811844eb668d820571bb0ae7fba12fc4b63a72bfad49b1bbf4fbe0c6111668161164c565b61116f82611353565b50600c600083815260200190815260200160002060009054906101000a900460ff16156111d1576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016111c89061340e565b60405180910390fd5b6001600c600084815260200190815260200160002060006101000a81548160ff0219169083151502179055503373ffffffffffffffffffffffffffffffffffffffff16827f07c2221c844690cb15e32907258d38446cd4a17bc9b84e2069cd955615d547fd60405160405180910390a35050565b6000600560008473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060008373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060009054906101000a900460ff16905092915050565b60007f7965db0b000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916148061134c575061134b82611c65565b5b9050919050565b60008061135f83611cc6565b9050600073ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff16036113d257826040517f7e2732890000000000000000000000000000000000000000000000000000000081526004016113c991906129d4565b60405180910390fd5b80915050919050565b60006004600083815260200190815260200160002060009054906101000a900473ffffffffffffffffffffffffffffffffffffffff169050919050565b600033905090565b61142d8383836001611d03565b505050565b60008061143e84611cc6565b9050600073ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff16146114805761147f818486611ec8565b5b600073ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff1614611511576114c2600085600080611d03565b6001600360008373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff168152602001908152602001600020600082825403925050819055505b600073ffffffffffffffffffffffffffffffffffffffff168573ffffffffffffffffffffffffffffffffffffffff1614611594576001600360008773ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff168152602001908152602001600020600082825401925050819055505b846002600086815260200190815260200160002060006101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff160217905550838573ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff167fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef60405160405180910390a4809150509392505050565b61165d81611658611418565b611f8c565b50565b600061166c8383610cdf565b6117475760016007600085815260200190815260200160002060000160008473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060006101000a81548160ff0219169083151502179055506116e4611418565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847f2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d60405160405180910390a46001905061174c565b600090505b92915050565b600061175e8383610cdf565b1561183a5760006007600085815260200190815260200160002060000160008473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060006101000a81548160ff0219169083151502179055506117d7611418565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847ff6391f5c32d9c69d2a47ea670b442974b53935d1edc7fd64eb21e047a839171b60405160405180910390a46001905061183f565b600090505b92915050565b61185f828260405180602001604052806000815250611fdd565b5050565b806006600084815260200190815260200160002090816118839190613231565b507ff8e1a15aba9398e019f0b49df1a4fde98ee17ae345cb5f6b5e2c27f5033e8ce7826040516118b391906129d4565b60405180910390a15050565b600073ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff160361193057816040517f5b08ba180000000000000000000000000000000000000000000000000000000081526004016119279190612745565b60405180910390fd5b80600560008573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060008473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060006101000a81548160ff0219169083151502179055508173ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff167f17307eab39ab6107e8899845ad3d59bd9653f200f220920489ca2b5937696c3183604051611a2191906125d4565b60405180910390a3505050565b60008373ffffffffffffffffffffffffffffffffffffffff163b1115611bdf578273ffffffffffffffffffffffffffffffffffffffff1663150b7a02611a72611418565b8685856040518563ffffffff1660e01b8152600401611a949493929190613483565b6020604051808303816000875af1925050508015611ad057506040513d601f19601f82011682018060405250810190611acd91906134e4565b60015b611b54573d8060008114611b00576040519150601f19603f3d011682016040523d82523d6000602084013e611b05565b606091505b506000815103611b4c57836040517f64a0ae92000000000000000000000000000000000000000000000000000000008152600401611b439190612745565b60405180910390fd5b805181602001fd5b63150b7a0260e01b7bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916817bffffffffffffffffffffffffffffffffffffffffffffffffffffffff191614611bdd57836040517f64a0ae92000000000000000000000000000000000000000000000000000000008152600401611bd49190612745565b60405180910390fd5b505b50505050565b606060405180602001604052806000815250905090565b6060611c0782611353565b506000611c12611be5565b90506000815111611c325760405180602001604052806000815250611c5d565b80611c3c84611ff9565b604051602001611c4d92919061339e565b6040516020818303038152906040525b915050919050565b6000634906490660e01b7bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff19161480611cbf5750611cbe826120c7565b5b9050919050565b60006002600083815260200190815260200160002060009054906101000a900473ffffffffffffffffffffffffffffffffffffffff169050919050565b8080611d3c5750600073ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1614155b15611e70576000611d4c84611353565b9050600073ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1614158015611db757508273ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff1614155b8015611dca5750611dc88184611245565b155b15611e0c57826040517fa9fbf51f000000000000000000000000000000000000000000000000000000008152600401611e039190612745565b60405180910390fd5b8115611e6e57838573ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff167f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b92560405160405180910390a45b505b836004600085815260200190815260200160002060006101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff16021790555050505050565b611ed38383836121a9565b611f8757600073ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1603611f4857806040517f7e273289000000000000000000000000000000000000000000000000000000008152600401611f3f91906129d4565b60405180910390fd5b81816040517f177e802f000000000000000000000000000000000000000000000000000000008152600401611f7e929190613511565b60405180910390fd5b505050565b611f968282610cdf565b611fd95780826040517fe2517d3f000000000000000000000000000000000000000000000000000000008152600401611fd092919061353a565b60405180910390fd5b5050565b611fe7838361226a565b611ff46000848484611a2e565b505050565b60606000600161200884612363565b01905060008167ffffffffffffffff81111561202757612026612b39565b5b6040519080825280601f01601f1916602001820160405280156120595781602001600182028036833780820191505090505b509050600082602001820190505b6001156120bc578080600190039150507f3031323334353637383961626364656600000000000000000000000000000000600a86061a8153600a85816120b0576120af613563565b5b04945060008503612067575b819350505050919050565b60007f80ac58cd000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916148061219257507f5b5e139f000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916145b806121a257506121a1826124b6565b5b9050919050565b60008073ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff161415801561226157508273ffffffffffffffffffffffffffffffffffffffff168473ffffffffffffffffffffffffffffffffffffffff16148061222257506122218484611245565b5b8061226057508273ffffffffffffffffffffffffffffffffffffffff16612248836113db565b73ffffffffffffffffffffffffffffffffffffffff16145b5b90509392505050565b600073ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16036122dc5760006040517f64a0ae920000000000000000000000000000000000000000000000000000000081526004016122d39190612745565b60405180910390fd5b60006122ea83836000611432565b9050600073ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff161461235e5760006040517f73c6ac6e0000000000000000000000000000000000000000000000000000000081526004016123559190612745565b60405180910390fd5b505050565b600080600090507a184f03e93ff9f4daa797ed6e38ed64bf6a1f01000000000000000083106123c1577a184f03e93ff9f4daa797ed6e38ed64bf6a1f01000000000000000083816123b7576123b6613563565b5b0492506040810190505b6d04ee2d6d415b85acef810000000083106123fe576d04ee2d6d415b85acef810000000083816123f4576123f3613563565b5b0492506020810190505b662386f26fc10000831061242d57662386f26fc10000838161242357612422613563565b5b0492506010810190505b6305f5e1008310612456576305f5e100838161244c5761244b613563565b5b0492506008810190505b612710831061247b57612710838161247157612470613563565b5b0492506004810190505b6064831061249e576064838161249457612493613563565b5b0492506002810190505b600a83106124ad576001810190505b80915050919050565b60007f01ffc9a7000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916149050919050565b6000604051905090565b600080fd5b600080fd5b60007fffffffff0000000000000000000000000000000000000000000000000000000082169050919050565b61256981612534565b811461257457600080fd5b50565b60008135905061258681612560565b92915050565b6000602082840312156125a2576125a161252a565b5b60006125b084828501612577565b91505092915050565b60008115159050919050565b6125ce816125b9565b82525050565b60006020820190506125e960008301846125c5565b92915050565b6000819050919050565b612602816125ef565b811461260d57600080fd5b50565b60008135905061261f816125f9565b92915050565b60006020828403121561263b5761263a61252a565b5b600061264984828501612610565b91505092915050565b600081519050919050565b600082825260208201905092915050565b60005b8381101561268c578082015181840152602081019050612671565b60008484015250505050565b6000601f19601f8301169050919050565b60006126b482612652565b6126be818561265d565b93506126ce81856020860161266e565b6126d781612698565b840191505092915050565b600060208201905081810360008301526126fc81846126a9565b905092915050565b600073ffffffffffffffffffffffffffffffffffffffff82169050919050565b600061272f82612704565b9050919050565b61273f81612724565b82525050565b600060208201905061275a6000830184612736565b92915050565b61276981612724565b811461277457600080fd5b50565b60008135905061278681612760565b92915050565b600080604083850312156127a3576127a261252a565b5b60006127b185828601612777565b92505060206127c285828601612610565b9150509250929050565b6000806000606084860312156127e5576127e461252a565b5b60006127f386828701612777565b935050602061280486828701612777565b925050604061281586828701612610565b9150509250925092565b6000819050919050565b6128328161281f565b811461283d57600080fd5b50565b60008135905061284f81612829565b92915050565b60006020828403121561286b5761286a61252a565b5b600061287984828501612840565b91505092915050565b61288b8161281f565b82525050565b60006020820190506128a66000830184612882565b92915050565b600080604083850312156128c3576128c261252a565b5b60006128d185828601612840565b92505060206128e285828601612777565b9150509250929050565b600080fd5b600080fd5b600080fd5b60008083601f840112612911576129106128ec565b5b8235905067ffffffffffffffff81111561292e5761292d6128f1565b5b60208301915083600182028301111561294a576129496128f6565b5b9250929050565b6000806000806060858703121561296b5761296a61252a565b5b600061297987828801612777565b945050602061298a87828801612610565b935050604085013567ffffffffffffffff8111156129ab576129aa61252f565b5b6129b7878288016128fb565b925092505092959194509250565b6129ce816125ef565b82525050565b60006020820190506129e960008301846129c5565b92915050565b60006080820190508181036000830152612a0981876126a9565b9050612a1860208301866129c5565b612a2560408301856129c5565b612a3260608301846125c5565b95945050505050565b600060208284031215612a5157612a5061252a565b5b6000612a5f84828501612777565b91505092915050565b600080600060408486031215612a8157612a8061252a565b5b600084013567ffffffffffffffff811115612a9f57612a9e61252f565b5b612aab868287016128fb565b93509350506020612abe86828701612610565b9150509250925092565b612ad1816125b9565b8114612adc57600080fd5b50565b600081359050612aee81612ac8565b92915050565b60008060408385031215612b0b57612b0a61252a565b5b6000612b1985828601612777565b9250506020612b2a85828601612adf565b9150509250929050565b600080fd5b7f4e487b7100000000000000000000000000000000000000000000000000000000600052604160045260246000fd5b612b7182612698565b810181811067ffffffffffffffff82111715612b9057612b8f612b39565b5b80604052505050565b6000612ba3612520565b9050612baf8282612b68565b919050565b600067ffffffffffffffff821115612bcf57612bce612b39565b5b612bd882612698565b9050602081019050919050565b82818337600083830152505050565b6000612c07612c0284612bb4565b612b99565b905082815260208101848484011115612c2357612c22612b34565b5b612c2e848285612be5565b509392505050565b600082601f830112612c4b57612c4a6128ec565b5b8135612c5b848260208601612bf4565b91505092915050565b60008060008060808587031215612c7e57612c7d61252a565b5b6000612c8c87828801612777565b9450506020612c9d87828801612777565b9350506040612cae87828801612610565b925050606085013567ffffffffffffffff811115612ccf57612cce61252f565b5b612cdb87828801612c36565b91505092959194509250565b60008060408385031215612cfe57612cfd61252a565b5b6000612d0c85828601612777565b9250506020612d1d85828601612777565b9150509250929050565b7f4e487b7100000000000000000000000000000000000000000000000000000000600052602260045260246000fd5b60006002820490506001821680612d6e57607f821691505b602082108103612d8157612d80612d27565b5b50919050565b6000606082019050612d9c6000830186612736565b612da960208301856129c5565b612db66040830184612736565b949350505050565b7f50656e6572696d6120746964616b2076616c6964000000000000000000000000600082015250565b6000612df460148361265d565b9150612dff82612dbe565b602082019050919050565b60006020820190508181036000830152612e2381612de7565b9050919050565b7f5a6f6e6120746964616b20646974656d756b616e000000000000000000000000600082015250565b6000612e6060148361265d565b9150612e6b82612e2a565b602082019050919050565b60006020820190508181036000830152612e8f81612e53565b9050919050565b7f4b756f7461206861626973000000000000000000000000000000000000000000600082015250565b6000612ecc600b8361265d565b9150612ed782612e96565b602082019050919050565b60006020820190508181036000830152612efb81612ebf565b9050919050565b7f4e487b7100000000000000000000000000000000000000000000000000000000600052601160045260246000fd5b6000612f3c826125ef565b9150612f47836125ef565b9250828201905080821115612f5f57612f5e612f02565b5b92915050565b6000612f70826125ef565b91507fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff8203612fa257612fa1612f02565b5b600182019050919050565b7f4e616d61206b6f736f6e67000000000000000000000000000000000000000000600082015250565b6000612fe3600b8361265d565b9150612fee82612fad565b602082019050919050565b6000602082019050818103600083015261301281612fd6565b9050919050565b7f4b756f7461206861727573206c65626968206461726920300000000000000000600082015250565b600061304f60188361265d565b915061305a82613019565b602082019050919050565b6000602082019050818103600083015261307e81613042565b9050919050565b60008190508160005260206000209050919050565b60006020601f8301049050919050565b600082821b905092915050565b6000600883026130e77fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff826130aa565b6130f186836130aa565b95508019841693508086168417925050509392505050565b6000819050919050565b600061312e613129613124846125ef565b613109565b6125ef565b9050919050565b6000819050919050565b61314883613113565b61315c61315482613135565b8484546130b7565b825550505050565b600090565b613171613164565b61317c81848461313f565b505050565b5b818110156131a057613195600082613169565b600181019050613182565b5050565b601f8211156131e5576131b681613085565b6131bf8461309a565b810160208510156131ce578190505b6131e26131da8561309a565b830182613181565b50505b505050565b600082821c905092915050565b6000613208600019846008026131ea565b1980831691505092915050565b600061322183836131f7565b9150826002028217905092915050565b61323a82612652565b67ffffffffffffffff81111561325357613252612b39565b5b61325d8254612d56565b6132688282856131a4565b600060209050601f83116001811461329b5760008415613289578287015190505b6132938582613215565b8655506132fb565b601f1984166132a986613085565b60005b828110156132d1578489015182556001820191506020850194506020810190506132ac565b868310156132ee57848901516132ea601f8916826131f7565b8355505b6001600288020188555050505b505050505050565b600061330f838561265d565b935061331c838584612be5565b61332583612698565b840190509392505050565b6000604082019050818103600083015261334b818587613303565b905061335a60208301846129c5565b949350505050565b600081905092915050565b600061337882612652565b6133828185613362565b935061339281856020860161266e565b80840191505092915050565b60006133aa828561336d565b91506133b6828461336d565b91508190509392505050565b7f54696b657420737564616820646970616b616900000000000000000000000000600082015250565b60006133f860138361265d565b9150613403826133c2565b602082019050919050565b60006020820190508181036000830152613427816133eb565b9050919050565b600081519050919050565b600082825260208201905092915050565b60006134558261342e565b61345f8185613439565b935061346f81856020860161266e565b61347881612698565b840191505092915050565b60006080820190506134986000830187612736565b6134a56020830186612736565b6134b260408301856129c5565b81810360608301526134c4818461344a565b905095945050505050565b6000815190506134de81612560565b92915050565b6000602082840312156134fa576134f961252a565b5b6000613508848285016134cf565b91505092915050565b60006040820190506135266000830185612736565b61353360208301846129c5565b9392505050565b600060408201905061354f6000830185612736565b61355c6020830184612882565b9392505050565b7f4e487b7100000000000000000000000000000000000000000000000000000000600052601260045260246000fdfea2646970667358221220a1eb861493eb621eb5c093664ac77609c9bfaf9a57a18824f4ea8c379d291ceb64736f6c634300081c0033",
    "linkReferences": {},
    "deployedLinkReferences": {}
  }
};
